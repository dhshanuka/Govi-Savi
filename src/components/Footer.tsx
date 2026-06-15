import { Sprout } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: 'var(--dark)', color: 'rgba(255, 255, 255, 0.7)', borderTop: '1px solid rgba(255, 255, 255, 0.1)', padding: '2.5rem 0', marginTop: 'auto' }}>
      <div className="app-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white' }}>
          <Sprout size={22} style={{ color: 'var(--secondary)' }} />
          <span style={{ fontWeight: 700, letterSpacing: '0.5px' }}>Govi-Savi Portal</span>
        </div>
        
        <p style={{ fontSize: '0.85rem' }}>
          Empowering Sri Lanka's farmers across all provinces and agricultural regions.
        </p>

        <p style={{ fontSize: '0.85rem' }}>
          &copy; {year} Govi-Savi. Connecting farmers directly to retail markets.
        </p>
      </div>
    </footer>
  );
}
