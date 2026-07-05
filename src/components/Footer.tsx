import Link from 'next/link';
import { Sprout } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="app-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <Sprout size={22} style={{ color: 'var(--secondary)' }} />
              <span>Govi-Savi Portal</span>
            </div>
            <p className="footer-tagline">
              Empowering Sri Lanka&apos;s farmers across all provinces with direct-to-retail agri-contracting.
            </p>
          </div>

          <div className="footer-col">
            <h4>Platform</h4>
            <div className="footer-links">
              <Link href="/register?role=FARMER">Register as Farmer</Link>
              <Link href="/register?role=BUYER">Register as Buyer</Link>
              <Link href="/login">Sign In</Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>Features</h4>
            <div className="footer-links">
              <span>NIC Verification</span>
              <span>Pre-Harvest Contracts</span>
              <span>Delivery Tracking</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} Govi-Savi. Connecting farmers directly to retail markets.</p>
          <p>All 9 provinces · Fair-trade contracts</p>
        </div>
      </div>
    </footer>
  );
}
