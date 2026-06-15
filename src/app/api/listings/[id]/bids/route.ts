import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'BUYER') {
      return NextResponse.json({ error: 'Unauthorized. Buyer access required.' }, { status: 401 });
    }

    const { id: listingId } = await params;
    const body = await request.json();
    const { offeredPricePerKg, quantity, deliveryTerms } = body;

    if (!offeredPricePerKg || !quantity || !deliveryTerms) {
      return NextResponse.json({ error: 'Missing required bid details' }, { status: 400 });
    }

    // Check if listing exists and is active
    const listing = await prisma.cropListing.findUnique({
      where: { id: listingId },
    });

    if (!listing) {
      return NextResponse.json({ error: 'Crop listing not found' }, { status: 404 });
    }

    if (listing.status !== 'ACTIVE') {
      return NextResponse.json({ error: 'This listing is no longer open for bidding.' }, { status: 400 });
    }

    // Check if buyer already bidded
    const existingBid = await prisma.bid.findFirst({
      where: {
        listingId,
        buyerId: session.user.id,
      },
    });

    if (existingBid) {
      return NextResponse.json({ error: 'You have already submitted a bid for this harvest listing.' }, { status: 400 });
    }

    // Insert new bid
    const newBid = await prisma.bid.create({
      data: {
        listingId,
        buyerId: session.user.id,
        offeredPricePerKg: parseFloat(offeredPricePerKg),
        quantity: parseFloat(quantity),
        deliveryTerms,
        status: 'PENDING',
      },
    });

    return NextResponse.json(newBid, { status: 201 });
  } catch (error: any) {
    console.error('Submit bid error:', error);
    return NextResponse.json({ error: 'Failed to submit contract offer.' }, { status: 500 });
  }
}
