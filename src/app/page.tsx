import Link from 'next/link';
import { Sprout, ShieldCheck, HeartHandshake, LineChart, Globe, Map, ArrowRight } from 'lucide-react';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import PreHarvestLedger from '@/components/PreHarvestLedger';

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
    <div className="page-section animate-fade" style={{ gap: '5rem', paddingBottom: '6rem' }}>
      {/* Premium Hero Section */}
      <section className="hero-section" style={{ padding: '6rem 0 4rem 0', position: 'relative', overflow: 'hidden' }}>
        <div className="app-container hero-content" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', maxWidth: '850px' }}>
          <span className="badge hero-badge" style={{ background: 'var(--secondary-bg)', color: 'var(--secondary)', border: '1px solid rgba(44, 106, 79, 0.15)', padding: '0.4rem 1rem', fontSize: '0.8rem', letterSpacing: '0.03em' }}>
            Empowering Smallholder Cooperatives &amp; Premium Exporters
          </span>
          <h1 className="hero-title" style={{ fontSize: '3.5rem', lineHeight: '1.15', fontWeight: '800', letterSpacing: '-0.02em', color: 'var(--dark)' }}>
            Bridging Sri Lanka&apos;s <span style={{ color: 'var(--primary)' }}>Fertile Soil</span> directly to Buyers
          </h1>
          <p className="hero-subtitle" style={{ fontSize: '1.15rem', color: 'var(--muted)', lineHeight: '1.65', maxWidth: '720px', margin: '0 auto' }}>
            Bypassing middleman fragmentation. Govi-Savi connects organic spice, fruit, and tea cooperatives across all 9 provinces of Sri Lanka directly to global exporters, premium restaurants, and boutique resorts under transparent, pre-harvest contracts.
          </p>
          <div className="hero-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <Link href="/register?role=FARMER" className="btn btn-primary" style={{ padding: '0.85rem 2rem' }}>
              Register as Farmer
            </Link>
            <Link href="/register?role=BUYER" className="btn btn-outline" style={{ padding: '0.85rem 2rem', background: '#ffffff', border: '1px solid var(--border)' }}>
              Register as Buyer
            </Link>
          </div>
        </div>
      </section>

      {/* Signature Pre-Harvest Ledger Section */}
      <section className="app-container">
        <PreHarvestLedger />
      </section>

      {/* Impact Stats Grid */}
      <section className="app-container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '0.5rem', color: 'var(--dark)' }}>Market Impact at a Glance</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>Direct transactions without intermediary commission cuts.</p>
        </div>
        
        <div className="stats-grid">
          <div className="premium-card stat-card" style={{ borderTop: '4px solid var(--secondary)' }}>
            <div className="icon-circle" style={{ background: 'var(--secondary-bg)', color: 'var(--secondary)' }}>
              <Sprout size={24} />
            </div>
            <h3 style={{ fontSize: '2.5rem', margin: '0.5rem 0 0.25rem 0', fontFamily: 'var(--font-sans)' }}>250+</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', fontWeight: '500' }}>Farming Cooperatives</p>
          </div>

          <div className="premium-card stat-card" style={{ borderTop: '4px solid var(--primary)' }}>
            <div className="icon-circle" style={{ background: 'rgba(196, 90, 48, 0.08)', color: 'var(--primary)' }}>
              <Map size={24} />
            </div>
            <h3 style={{ fontSize: '2.5rem', margin: '0.5rem 0 0.25rem 0', fontFamily: 'var(--font-sans)' }}>9</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', fontWeight: '500' }}>Provinces Island-wide</p>
          </div>

          <div className="premium-card stat-card" style={{ borderTop: '4px solid var(--secondary)' }}>
            <div className="icon-circle" style={{ background: 'var(--secondary-bg)', color: 'var(--secondary)' }}>
              <LineChart size={24} />
            </div>
            <h3 style={{ fontSize: '2.5rem', margin: '0.5rem 0 0.25rem 0', fontFamily: 'var(--font-sans)' }}>14,500+</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', fontWeight: '500' }}>kg Produce Contracted</p>
          </div>

          <div className="premium-card stat-card" style={{ borderTop: '4px solid var(--primary)' }}>
            <div className="icon-circle" style={{ background: 'rgba(196, 90, 48, 0.08)', color: 'var(--primary)' }}>
              <HeartHandshake size={24} />
            </div>
            <h3 style={{ fontSize: '2.5rem', margin: '0.5rem 0 0.25rem 0', fontFamily: 'var(--font-sans)' }}>LKR 6.2M</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', fontWeight: '500' }}>Direct Farmer Revenue</p>
          </div>
        </div>
      </section>

      {/* Benefits Split Grid */}
      <section className="app-container benefits-grid" style={{ gap: '2rem' }}>
        <div className="premium-card benefit-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', padding: '2.5rem' }}>
          <span className="badge" style={{ background: 'var(--secondary-bg)', color: 'var(--secondary)', border: '1px solid rgba(44, 106, 79, 0.15)' }}>For Farming Cooperatives</span>
          <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', color: 'var(--dark)' }}>Secured Pre-Purchase Pricing</h3>
          <p style={{ color: 'var(--muted)', lineHeight: '1.6', fontSize: '0.95rem' }}>
            Eliminate middleman exploitation during harvest peak gluts. List your upcoming crops (cinnamon, mangoes, pepper) weeks in advance, receive competitive pre-purchase contract bids from verified exporters, and secure guaranteed income before reaping the soil.
          </p>
          <ul className="benefit-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.25rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
            <li>List expected harvest dates, crop variety, volume, and minimum price threshold.</li>
            <li>NIC verification creates immediate trust with local and foreign buyers.</li>
            <li>Receive multiple transparent bids and choose the terms that fit your cooperative.</li>
          </ul>
          <Link href="/register?role=FARMER" className="btn btn-primary" style={{ marginTop: '1rem', width: 'fit-content', gap: '0.75rem' }}>
            Start Listing Harvests
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="premium-card benefit-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', padding: '2.5rem' }}>
          <span className="badge" style={{ background: 'rgba(196, 90, 48, 0.08)', color: 'var(--primary)', border: '1px solid rgba(196, 90, 48, 0.15)' }}>For Exporters &amp; Retailers</span>
          <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', color: 'var(--dark)' }}>Traceable, High-Quality Supply</h3>
          <p style={{ color: 'var(--muted)', lineHeight: '1.6', fontSize: '0.95rem' }}>
            Secure direct supply of Ceylon&apos;s finest spices, fruits, and herbs. Trace your produce directly back to the registered farmer cooperative and check their local identity card verification status. Pre-purchase harvests with clear delivery timelines.
          </p>
          <ul className="benefit-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.25rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
            <li>Browse regional harvests in real-time from all provinces across Sri Lanka.</li>
            <li>Place bids specifying bidded prices per kilogram and shipping demands.</li>
            <li>Monitor delivery progression from harvest preparation to shipping tracking.</li>
          </ul>
          <Link href="/register?role=BUYER" className="btn btn-secondary" style={{ marginTop: '1rem', width: 'fit-content', gap: '0.75rem', border: '1px solid var(--border)' }}>
            Browse Available Produce
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Feature Banner Section */}
      <section className="app-container">
        <div className="glass-panel feature-banner" style={{ border: '1px solid var(--border)', background: 'rgba(255, 255, 255, 0.75)' }}>
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-serif)', color: 'var(--dark)' }}>NIC-Verified Traceability &amp; Direct Bidding</h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.6, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              We authenticate every farmer cooperative using Sri Lankan National Identity Card (NIC) validations. Buyers receive high-quality, unadulterated organic products directly from the soil, complete with regional metadata maps and cooperative group origins.
            </p>
            <div className="feature-checklist" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="feature-checklist-item" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <ShieldCheck size={20} style={{ color: 'var(--primary)' }} />
                <span style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--dark)' }}>Verified National Identity Card Format Check</span>
              </div>
              <div className="feature-checklist-item" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Globe size={20} style={{ color: 'var(--secondary)' }} />
                <span style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--dark)' }}>Direct Local Delivery Status &amp; Logistics logs</span>
              </div>
            </div>
          </div>
          <div className="feature-icon-large">
            <div>
              <ShieldCheck size={100} strokeWidth={1.25} style={{ color: 'var(--primary)', opacity: 0.85 }} />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="app-container">
        <div className="cta-banner" style={{ background: 'linear-gradient(135deg, var(--dark) 0%, #15261F 100%)', color: '#ffffff', border: '1px solid rgba(44, 106, 79, 0.2)' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.25rem', marginBottom: '0.75rem' }}>Ready to join the fair-trade network?</h2>
          <p style={{ opacity: 0.85, maxWidth: '650px', margin: '0 auto 2rem auto', fontSize: '1rem', lineHeight: '1.6' }}>
            Whether you grow premium spices or export Ceylon tea, Govi-Savi connects you directly — no middlemen, full traceability, transparent contracts.
          </p>
          <div className="cta-actions" style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <Link href="/register?role=FARMER" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>
              Join as Farmer
            </Link>
            <Link href="/register?role=BUYER" className="btn btn-outline" style={{ padding: '0.75rem 2rem', color: '#ffffff', borderColor: 'rgba(255,255,255,0.35)' }}>
              Join as Buyer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

