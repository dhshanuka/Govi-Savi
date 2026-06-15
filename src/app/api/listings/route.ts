import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET all active listings with filters
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const region = searchParams.get('region');
    const search = searchParams.get('search');

    const where: any = { status: 'ACTIVE' };

    if (region && region !== 'All') {
      where.region = region;
    }

    if (search) {
      where.cropName = {
        contains: search,
      };
    }

    const listings = await prisma.cropListing.findMany({
      where,
      include: {
        farmer: {
          select: {
            name: true,
            isVerified: true,
            region: true,
            cooperative: true,
            phone: true,
          },
        },
        bids: {
          include: {
            buyer: {
              select: {
                name: true,
                orgName: true,
                phone: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(listings);
  } catch (error: any) {
    console.error('Fetch listings error:', error);
    return NextResponse.json({ error: 'Failed to fetch crop listings.' }, { status: 500 });
  }
}

// POST create a new listing (Farmer only)
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'FARMER') {
      return NextResponse.json({ error: 'Unauthorized. Farmer access required.' }, { status: 401 });
    }

    const body = await request.json();
    const { cropName, variety, quantity, minPricePerKg, expectedHarvestDate, description, region } = body;

    if (!cropName || !quantity || !minPricePerKg || !expectedHarvestDate || !description || !region) {
      return NextResponse.json({ error: 'Missing required crop fields' }, { status: 400 });
    }

    const newListing = await prisma.cropListing.create({
      data: {
        farmerId: session.user.id,
        cropName,
        variety: variety || null,
        quantity: parseFloat(quantity),
        minPricePerKg: parseFloat(minPricePerKg),
        expectedHarvestDate: new Date(expectedHarvestDate),
        description,
        region,
        status: 'ACTIVE',
      },
    });

    return NextResponse.json(newListing, { status: 201 });
  } catch (error: any) {
    console.error('Create listing error:', error);
    return NextResponse.json({ error: 'Failed to publish crop listing.' }, { status: 500 });
  }
}
