'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Sprout, LayoutDashboard, PlusCircle, ShoppingBag, FileText, LogOut, LogIn } from 'lucide-react';

export default function Navbar() {
  const { data: session } = useSession();
  const user = session?.user;

  return (
    <header className="animate-fade">
      <div className="app-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.4rem', color: 'var(--primary)' }}>
          <Sprout size={28} strokeWidth={2.5} />
          <span>Govi-Savi</span>
        </Link>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          {user ? (
            <>
              {/* Farmer Links */}
              {user.role === 'FARMER' && (
                <>
                  <Link href="/farmer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.95rem', fontWeight: 500 }}>
                    <LayoutDashboard size={18} />
                    <span>Dashboard</span>
                  </Link>
                  <Link href="/farmer/listings/new" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.95rem', fontWeight: 500 }}>
                    <PlusCircle size={18} />
                    <span>Post Harvest</span>
                  </Link>
                </>
              )}

              {/* Buyer Links */}
              {user.role === 'BUYER' && (
                <>
                  <Link href="/buyer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.95rem', fontWeight: 500 }}>
                    <ShoppingBag size={18} />
                    <span>Marketplace</span>
                  </Link>
                  <Link href="/buyer/contracts" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.95rem', fontWeight: 500 }}>
                    <FileText size={18} />
                    <span>My Contracts</span>
                  </Link>
                </>
              )}

              {/* User Identity Info */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderLeft: '1px solid var(--border)', paddingLeft: '1.5rem', marginLeft: '0.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{user.name}</span>
                  <span className={`badge ${user.role === 'FARMER' ? 'badge-success' : 'badge-info'}`} style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem', marginTop: '0.15rem' }}>
                    {user.role === 'FARMER' ? 'FARMER' : 'BUYER'}
                  </span>
                </div>
                
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="btn btn-outline"
                  style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  title="Sign Out"
                >
                  <LogOut size={16} />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link href="/login" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.95rem', fontWeight: 600 }}>
                <LogIn size={18} />
                <span>Login</span>
              </Link>
              <Link href="/register" className="btn btn-primary" style={{ padding: '0.5rem 1.2rem', borderRadius: 'var(--radius-md)' }}>
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
