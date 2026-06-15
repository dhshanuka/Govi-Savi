import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'FARMER') {
      return NextResponse.json({ error: 'Unauthorized. Farmer access required.' }, { status: 401 });
    }

    const deliveries = await prisma.delivery.findMany({
      where: {
        bid: {
          listing: {
            farmerId: session.user.id,
          },
        },
      },
      include: {
        bid: {
          include: {
            buyer: {
              select: {
                name: true,
                orgName: true,
                phone: true,
              },
            },
            listing: {
              select: {
                cropName: true,
                region: true,
              },
            },
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    return NextResponse.json(deliveries);
  } catch (error: any) {
    console.error('Fetch farmer contracts error:', error);
    return NextResponse.json({ error: 'Failed to fetch contracts.' }, { status: 500 });
  }
}
