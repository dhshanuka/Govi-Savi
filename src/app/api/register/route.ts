import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

// Sri Lankan NIC formats:
// Old: 9 digits followed by 'V' or 'X' (case insensitive)
// New: 12 digits
const OLD_NIC_REGEX = /^[0-9]{9}[vVxX]$/;
const NEW_NIC_REGEX = /^[0-9]{12}$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, name, role, phone, nic, region, cooperative, orgName, orgType, address } = body;

    // Basic common validations
    if (!email || !password || !name || !role) {
      return NextResponse.json({ error: 'Missing required common fields' }, { status: 400 });
    }

    if (role !== 'FARMER' && role !== 'BUYER') {
      return NextResponse.json({ error: 'Invalid user role' }, { status: 400 });
    }

    // Role-specific validations
    if (role === 'FARMER') {
      if (!nic || !region || !phone) {
        return NextResponse.json({ error: 'Farmers must provide NIC, phone number, and agricultural region' }, { status: 400 });
      }

      const isValidNic = OLD_NIC_REGEX.test(nic) || NEW_NIC_REGEX.test(nic);
      if (!isValidNic) {
        return NextResponse.json({ error: 'Invalid Sri Lankan NIC format. Use 9 digits with a letter (e.g. 941234567V) or 12 digits.' }, { status: 400 });
      }
    } else {
      if (!orgName || !orgType || !phone) {
        return NextResponse.json({ error: 'Buyers must provide organization name, type, and phone number' }, { status: 400 });
      }
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'User with this email already exists' }, { status: 400 });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create User record
    const userData: any = {
      email,
      name,
      password: hashedPassword,
      role,
      phone,
    };

    if (role === 'FARMER') {
      userData.nic = nic;
      userData.region = region;
      userData.cooperative = cooperative || null;
      userData.isVerified = true; // Auto-verify format-validated NICs for convenience
    } else {
      userData.orgName = orgName;
      userData.orgType = orgType;
      userData.address = address || null;
    }

    const newUser = await prisma.user.create({
      data: userData,
    });

    // Remove password from response
    const { password: _, ...result } = newUser;

    return NextResponse.json({ message: 'User registered successfully', user: result }, { status: 201 });
  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Something went wrong during registration.' }, { status: 500 });
  }
}
