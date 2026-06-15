import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'BUYER') {
      return NextResponse.json({ error: 'Unauthorized. Buyer access required.' }, { status: 401 });
    }

    const deliveries = await prisma.delivery.findMany({
      where: {
        bid: {
          buyerId: session.user.id,
        },
      },
      include: {
        bid: {
          include: {
            listing: {
              include: {
                farmer: {
                  select: {
                    name: true,
                    isVerified: true,
                    cooperative: true,
                    phone: true,
                  },
                },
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
    console.error('Fetch buyer contracts error:', error);
    return NextResponse.json({ error: 'Failed to fetch buyer contracts.' }, { status: 500 });
  }
}
