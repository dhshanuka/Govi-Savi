'use client';

import { Suspense, useState, useEffect } from 'react';
import { signIn, getSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Sprout, LogIn } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Show errors forwarded by next-auth
    const authError = searchParams.get('error');
    if (authError === 'CredentialsSignin') {
      setError('Invalid email or password. Please try again.');
    } else if (authError) {
      setError('An error occurred during authentication.');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError(res.error);
        setIsLoading(false);
        return;
      }

      // Check user role from session to route correctly
      const session = await getSession();
      const role = session?.user?.role;

      if (role === 'FARMER') {
        router.push('/farmer');
      } else if (role === 'BUYER') {
        router.push('/buyer');
      } else {
        router.push('/');
      }
    } catch (err: any) {
      setError('Failed to connect to the authentication server.');
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-center animate-fade" style={{ minHeight: 'calc(100vh - 120px)', padding: '2rem 1.5rem' }}>
      <div className="premium-card" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem 2rem' }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ background: 'var(--secondary-bg)', width: '55px', height: '55px', borderRadius: '50%', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem auto' }}>
            <Sprout size={28} />
          </div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--dark)' }}>Welcome to Govi-Savi</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
            Sign in to access your direct-to-retail portal
          </p>
        </div>

        {error && (
          <div className="badge badge-error" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', display: 'block', fontSize: '0.85rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="e.g. farmer1@govisavi.lk"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.5rem', display: 'flex', gap: '0.5rem', fontSize: '1rem' }}
            disabled={isLoading}
          >
            <LogIn size={18} />
            <span>{isLoading ? 'Signing In...' : 'Sign In'}</span>
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.85rem', color: 'var(--muted)' }}>
          Don't have an account?{' '}
          <Link href="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
        <p style={{ color: 'var(--muted)' }}>Loading authentication form...</p>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
