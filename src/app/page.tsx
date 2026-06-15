import Link from 'next/link';
import { Sprout, ShieldCheck, HeartHandshake, LineChart, Globe, Map } from 'lucide-react';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    if (session.user.role === 'FARMER') {
      redirect('/farmer');
    } else if (session.user.role === 'BUYER') {
      redirect('/buyer');
    }
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', paddingBottom: '5rem' }} className="animate-fade">
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(236, 253, 245, 0.8) 0%, rgba(204, 251, 241, 0.4) 100%)',
        padding: '5rem 0 6rem 0',
        borderBottom: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle decorative circles */}
        <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.04)', zIndex: 0 }} />
        <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '500px', height: '500px', borderRadius: '50%', background: 'rgba(5, 150, 105, 0.03)', zIndex: 0 }} />

        <div className="app-container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '800px' }}>
          <span className="badge badge-success" style={{ marginBottom: '1.5rem', padding: '0.4rem 1rem', fontSize: '0.85rem' }}>
            Empowering Smallholder Farmers & Premium Buyers
          </span>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--dark)', letterSpacing: '-1px', marginBottom: '1.5rem', lineHeight: '1.15' }}>
            Direct-to-Retail Agri-Contracting in Sri Lanka
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--muted)', lineHeight: '1.6', marginBottom: '2.5rem' }}>
            Bypassing middleman price fragmentation. Govi-Savi connects organic cooperatives across all 9 provinces of Sri Lanka directly to exporters, restaurants, and boutique resorts under transparent, fair-trade pre-harvest contracts.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/register?role=FARMER" className="btn btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
              Register as Farmer
            </Link>
            <Link href="/register?role=BUYER" className="btn btn-secondary" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
              Register as Buyer
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="app-container">
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2.5rem' }}>Marketplace Impact at a Glance</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          <div className="premium-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
            <div style={{ background: 'var(--secondary-bg)', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto', color: 'var(--primary)' }} className="flex-center">
              <Sprout size={24} />
            </div>
            <h3 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>250+</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>Registered Farmers & Coops</p>
          </div>

          <div className="premium-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
            <div style={{ background: 'var(--secondary-bg)', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto', color: 'var(--primary)' }} className="flex-center">
              <Map size={24} />
            </div>
            <h3 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>9</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>Provinces Island-wide</p>
          </div>

          <div className="premium-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
            <div style={{ background: 'var(--secondary-bg)', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto', color: 'var(--primary)' }} className="flex-center">
              <LineChart size={24} />
            </div>
            <h3 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>14,500+</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>kg Produce Contracted</p>
          </div>

          <div className="premium-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
            <div style={{ background: 'var(--secondary-bg)', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto', color: 'var(--primary)' }} className="flex-center">
              <HeartHandshake size={24} />
            </div>
            <h3 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>LKR 6.2M</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>Direct Transaction Value</p>
          </div>
        </div>
      </section>

      {/* Core Benefits */}
      <section className="app-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {/* Farmer cooperative details */}
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2.5rem' }}>
          <div className="badge badge-success">For Farming Cooperatives</div>
          <h3 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>Secured Pre-Purchase Pricing</h3>
          <p style={{ color: 'var(--muted)', lineHeight: '1.5' }}>
            Stop worrying about middleman price manipulation during harvest peaks. List your upcoming crops (cinnamon, mangoes, herbs) weeks in advance, receive pre-purchase contract bids from verified buyers, and secure guaranteed income before you harvest.
          </p>
          <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.95rem' }}>
            <li>List crop type, volume, expected harvest date, and minimum pricing threshold.</li>
            <li>NIC verification creates immediate buyer trust in your cooperative.</li>
            <li>Receive multiple buyer bids and accept the terms that fit you.</li>
          </ul>
          <Link href="/register?role=FARMER" className="btn btn-primary" style={{ marginTop: '1rem', width: 'fit-content' }}>
            Start Listing Harvests
          </Link>
        </div>

        {/* Buyer boutique details */}
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2.5rem' }}>
          <div className="badge badge-info">For Exporters & Boutique Retailers</div>
          <h3 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>Traceable, High-Quality Supply</h3>
          <p style={{ color: 'var(--muted)', lineHeight: '1.5' }}>
            Secure direct supply of Ceylon\'s finest spices, fruits, and herbs. Trace your produce directly back to the registered farmer cooperative and check their local identity card verification status. Pre-purchase harvests with clear delivery timelines.
          </p>
          <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.95rem' }}>
            <li>Browse regional harvests in real-time from all provinces and districts across Sri Lanka.</li>
            <li>Place bids specifying bidded prices per kilogram and shipping demands.</li>
            <li>Monitor delivery progression from harvest preparation to shipping tracking.</li>
          </ul>
          <Link href="/register?role=BUYER" className="btn btn-secondary" style={{ marginTop: '1rem', width: 'fit-content' }}>
            Browse Available Produce
          </Link>
        </div>
      </section>

      {/* Safety & Tracing Feature Banner */}
      <section className="app-container">
        <div className="glass-panel" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', padding: '3rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>NIC-Verified Traceability & Direct Bidding</h2>
            <p style={{ color: 'var(--muted)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              We authenticate every farmer cooperative using Sri Lankan National Identity Card (NIC) validations. Buyers receive high-quality, unadulterated organic products directly from the soil, complete with regional metadata maps and cooperative group origins.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
                <ShieldCheck size={20} style={{ color: 'var(--primary)' }} />
                <span>Verified National Identity Card Format Check</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
                <Globe size={20} style={{ color: 'var(--primary)' }} />
                <span>Direct Local Delivery Status & Logistics logs</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ background: 'var(--secondary-bg)', padding: '2.5rem', borderRadius: '50%', color: 'var(--primary)' }}>
              <ShieldCheck size={100} strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
