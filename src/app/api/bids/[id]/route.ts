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

    const { id: bidId } = await params;
    const body = await request.json();
    const { action } = body; // "ACCEPT" | "REJECT"

    if (action !== 'ACCEPT' && action !== 'REJECT') {
      return NextResponse.json({ error: 'Invalid action. Must be ACCEPT or REJECT.' }, { status: 400 });
    }

    // Find the bid
    const bid = await prisma.bid.findUnique({
      where: { id: bidId },
      include: {
        listing: true,
      },
    });

    if (!bid) {
      return NextResponse.json({ error: 'Bid not found' }, { status: 404 });
    }

    // Verify current farmer owns the listing
    if (bid.listing.farmerId !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized. You do not own this harvest listing.' }, { status: 403 });
    }

    if (bid.listing.status !== 'ACTIVE') {
      return NextResponse.json({ error: 'This crop listing is already contracted or closed.' }, { status: 400 });
    }

    if (action === 'ACCEPT') {
      // Run database transaction to accept contract, reject others, close listing and initialize delivery tracking
      const result = await prisma.$transaction(async (tx) => {
        // 1. Accept this bid
        const acceptedBid = await tx.bid.update({
          where: { id: bidId },
          data: { status: 'ACCEPTED' },
        });

        // 2. Reject other bids for this listing
        await tx.bid.updateMany({
          where: {
            listingId: bid.listingId,
            id: { not: bidId },
          },
          data: { status: 'REJECTED' },
        });

        // 3. Mark listing as CONTRACTED
        await tx.cropListing.update({
          where: { id: bid.listingId },
          data: { status: 'CONTRACTED' },
        });

        // 4. Create Delivery status log
        const initialLogs = JSON.stringify([
          {
            time: new Date().toISOString(),
            status: 'PREPARING',
            msg: 'Contract confirmed. Farmer is preparing harvest.',
          },
        ]);

        const delivery = await tx.delivery.create({
          data: {
            bidId,
            status: 'PREPARING',
            trackingLogs: initialLogs,
          },
        });

        return { acceptedBid, delivery };
      });

      return NextResponse.json({ message: 'Contract accepted and tracking initialized.', result });
    } else {
      // Just decline the bid
      const updatedBid = await prisma.bid.update({
        where: { id: bidId },
        data: { status: 'REJECTED' },
      });

      return NextResponse.json({ message: 'Offer declined successfully.', updatedBid });
    }
  } catch (error: any) {
    console.error('Bid status update error:', error);
    return NextResponse.json({ error: 'Failed to update offer status.' }, { status: 500 });
  }
}
