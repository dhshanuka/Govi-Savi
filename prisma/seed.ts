import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Govi-Savi database...');

  // Clean existing tables
  await prisma.delivery.deleteMany({});
  await prisma.bid.deleteMany({});
  await prisma.cropListing.deleteMany({});
  await prisma.user.deleteMany({});

  const hashedPassword = await bcrypt.hash('password123', 10);

  // 1. Create Farmers
  const farmer1 = await prisma.user.create({
    data: {
      email: 'farmer1@govisavi.lk',
      name: 'Bandara Senanayake',
      password: hashedPassword,
      role: 'FARMER',
      nic: '782345678V',
      region: 'Uva',
      cooperative: 'Uva Harvest Cooperative',
      phone: '+94 77 123 4567',
      isVerified: true,
    },
  });

  const farmer2 = await prisma.user.create({
    data: {
      email: 'farmer2@govisavi.lk',
      name: 'Sinnathamby Selvam',
      password: hashedPassword,
      role: 'FARMER',
      nic: '198512345678',
      region: 'Northern',
      cooperative: 'Northern Organic Growers',
      phone: '+94 71 987 6543',
      isVerified: true,
    },
  });

  const farmer3 = await prisma.user.create({
    data: {
      email: 'farmer3@govisavi.lk',
      name: 'Kusal Perera',
      password: hashedPassword,
      role: 'FARMER',
      nic: '912345678V',
      region: 'Western',
      cooperative: 'Western Spice Growers',
      phone: '+94 72 345 6789',
      isVerified: true,
    },
  });

  // 2. Create Buyers
  const buyer1 = await prisma.user.create({
    data: {
      email: 'buyer1@govisavi.lk',
      name: 'Amara de Silva',
      password: hashedPassword,
      role: 'BUYER',
      orgName: 'Amaya Lake Boutique Resort',
      orgType: 'Hotel',
      address: 'Dambulla, Sri Lanka',
      phone: '+94 66 223 1234',
    },
  });

  const buyer2 = await prisma.user.create({
    data: {
      email: 'buyer2@govisavi.lk',
      name: 'Nuwan Perera',
      password: hashedPassword,
      role: 'BUYER',
      orgName: 'Lanka Organic Exporters',
      orgType: 'Exporter',
      address: 'Colombo 03, Sri Lanka',
      phone: '+94 11 254 3210',
    },
  });

  console.log('Users seeded successfully!');

  // 3. Create Crop Listings
  const listing1 = await prisma.cropListing.create({
    data: {
      farmerId: farmer1.id,
      cropName: 'Ceylon Cinnamon',
      variety: 'Alba Premium',
      quantity: 250,
      minPricePerKg: 2400,
      expectedHarvestDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 3 weeks out
      description: 'Grown organically on the slopes of Ella, Badulla. High essential oil content, premium hand-peeled Alba grade sticks.',
      region: 'Uva',
      status: 'ACTIVE',
    },
  });

  const listing2 = await prisma.cropListing.create({
    data: {
      farmerId: farmer2.id,
      cropName: 'Karutha Kolomban Mangoes',
      variety: 'Grade A Export Quality',
      quantity: 600,
      minPricePerKg: 750,
      expectedHarvestDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week out
      description: 'Harvested fresh from Jaffna dry-zone orchards. Naturally ripened, extremely sweet, fiberless organic mangoes.',
      region: 'Northern',
      status: 'ACTIVE',
    },
  });

  const listing3 = await prisma.cropListing.create({
    data: {
      farmerId: farmer1.id,
      cropName: 'Centella Asiatica (Gotukola)',
      variety: 'Local Wild-type',
      quantity: 80,
      minPricePerKg: 350,
      expectedHarvestDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days out
      description: 'Fresh wetland leafy herb grown in Spring-fed terraces in Badulla. Hand picked daily, perfect for local fresh salads and juices.',
      region: 'Uva',
      status: 'ACTIVE',
    },
  });

  const listing4 = await prisma.cropListing.create({
    data: {
      farmerId: farmer3.id,
      cropName: 'Organic Black Pepper',
      variety: 'Garbled Premium',
      quantity: 400,
      minPricePerKg: 1850,
      expectedHarvestDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks out
      description: 'Hand-picked organic black pepper from the hills of Gampaha. Sun-dried and carefully sorted.',
      region: 'Western',
      status: 'ACTIVE',
    },
  });

  console.log('Listings seeded successfully!');
  console.log('Seeding finished!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
