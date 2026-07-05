'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useState, type ComponentType } from 'react';
import {
  Sprout,
  LayoutDashboard,
  PlusCircle,
  ShoppingBag,
  FileText,
  LogOut,
  LogIn,
  Menu,
  X,
} from 'lucide-react';

function NavLink({
  href,
  icon: Icon,
  label,
  onClick,
}: {
  href: string;
  icon: ComponentType<{ size?: number }>;
  label: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
      onClick={onClick}
    >
      <Icon size={18} />
      <span>{label}</span>
    </Link>
  );
}

export default function Navbar() {
  const { data: session } = useSession();
  const user = session?.user;
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="animate-fade" style={{ position: 'sticky', top: 0 }}>
      <div className="app-container navbar-inner">
        <Link href="/" className="navbar-logo" onClick={closeMenu}>
          <Sprout size={28} strokeWidth={2.5} />
          <span>Govi-Savi</span>
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`navbar-nav ${menuOpen ? 'navbar-nav-open' : ''}`}>
          {user ? (
            <>
              {user.role === 'FARMER' && (
                <>
                  <NavLink href="/farmer" icon={LayoutDashboard} label="Dashboard" onClick={closeMenu} />
                  <NavLink href="/farmer/listings/new" icon={PlusCircle} label="Post Harvest" onClick={closeMenu} />
                </>
              )}

              {user.role === 'BUYER' && (
                <>
                  <NavLink href="/buyer" icon={ShoppingBag} label="Marketplace" onClick={closeMenu} />
                  <NavLink href="/buyer/contracts" icon={FileText} label="My Contracts" onClick={closeMenu} />
                </>
              )}

              <div className="navbar-user">
                <div className="navbar-user-info">
                  <span className="navbar-user-name">{user.name}</span>
                  <span
                    className={`badge ${user.role === 'FARMER' ? 'badge-success' : 'badge-info'}`}
                    style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem', marginTop: '0.15rem' }}
                  >
                    {user.role === 'FARMER' ? 'FARMER' : 'BUYER'}
                  </span>
                </div>

                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="btn btn-outline"
                  style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)' }}
                  title="Sign Out"
                >
                  <LogOut size={16} />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className="nav-link" onClick={closeMenu}>
                <LogIn size={18} />
                <span>Login</span>
              </Link>
              <Link
                href="/register"
                className="btn btn-primary"
                style={{ padding: '0.6rem 1.2rem', marginTop: '0.25rem' }}
                onClick={closeMenu}
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
