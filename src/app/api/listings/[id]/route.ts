import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'FARMER') {
      return NextResponse.json({ error: 'Unauthorized. Farmer access required.' }, { status: 401 });
    }

    const { id: listingId } = await params;

    // Find the listing
    const listing = await prisma.cropListing.findUnique({
      where: { id: listingId },
    });

    if (!listing) {
      return NextResponse.json({ error: 'Harvest listing not found' }, { status: 404 });
    }

    // Verify ownership
    if (listing.farmerId !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized. You do not own this listing.' }, { status: 403 });
    }

    // Delete listing
    await prisma.cropListing.delete({
      where: { id: listingId },
    });

    return NextResponse.json({ message: 'Listing deleted successfully.' });
  } catch (error: any) {
    console.error('Delete listing error:', error);
    return NextResponse.json({ error: 'Failed to delete listing.' }, { status: 500 });
  }
}
