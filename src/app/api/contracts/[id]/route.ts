import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'FARMER') {
      return NextResponse.json({ error: 'Unauthorized. Farmer access required.' }, { status: 401 });
    }

    const { id: deliveryId } = await params;
    const body = await request.json();
    const { status, message } = body; // status: "PREPARING" | "SHIPPED" | "DELIVERED", message: string

    if (!status || !message) {
      return NextResponse.json({ error: 'Missing status or tracking message' }, { status: 400 });
    }

    if (status !== 'PREPARING' && status !== 'SHIPPED' && status !== 'DELIVERED') {
      return NextResponse.json({ error: 'Invalid delivery status.' }, { status: 400 });
    }

    // Find the delivery record
    const delivery = await prisma.delivery.findUnique({
      where: { id: deliveryId },
      include: {
        bid: {
          include: {
            listing: true,
          },
        },
      },
    });

    if (!delivery) {
      return NextResponse.json({ error: 'Delivery record not found' }, { status: 404 });
    }

    // Check ownership (must be the farmer who listed it)
    if (delivery.bid.listing.farmerId !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized. You do not own this contract.' }, { status: 403 });
    }

    // Parse current tracking logs
    let logs = [];
    try {
      logs = JSON.parse(delivery.trackingLogs);
    } catch (e) {
      logs = [];
    }

    // Append new log entry
    logs.push({
      time: new Date().toISOString(),
      status,
      msg: message,
    });

    // Update status in a database transaction
    const updatedDelivery = await prisma.$transaction(async (tx) => {
      const dev = await tx.delivery.update({
        where: { id: deliveryId },
        data: {
          status,
          trackingLogs: JSON.stringify(logs),
        },
      });

      // If status is DELIVERED, mark crop listing as COMPLETED
      if (status === 'DELIVERED') {
        await tx.cropListing.update({
          where: { id: delivery.bid.listingId },
          data: { status: 'COMPLETED' },
        });
      }

      return dev;
    });

    return NextResponse.json(updatedDelivery);
  } catch (error: any) {
    console.error('Update contract error:', error);
    return NextResponse.json({ error: 'Failed to update contract delivery status.' }, { status: 500 });
  }
}
