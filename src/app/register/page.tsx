'use client';

import { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Sprout, User, ShieldCheck } from 'lucide-react';
import { SRI_LANKA_REGIONS } from '@/lib/regions';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Determine starting tab based on URL query
  const queryRole = searchParams.get('role');
  const [role, setRole] = useState<'FARMER' | 'BUYER'>(queryRole === 'BUYER' ? 'BUYER' : 'FARMER');

  // Common fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  // Farmer fields
  const [nic, setNic] = useState('');
  const [region, setRegion] = useState('Uva');
  const [cooperative, setCooperative] = useState('');

  // Buyer fields
  const [orgName, setOrgName] = useState('');
  const [orgType, setOrgType] = useState('Hotel');
  const [address, setAddress] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (queryRole === 'BUYER') {
      setRole('BUYER');
    } else if (queryRole === 'FARMER') {
      setRole('FARMER');
    }
  }, [queryRole]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const payload: any = {
      email,
      password,
      name,
      role,
      phone,
    };

    if (role === 'FARMER') {
      payload.nic = nic;
      payload.region = region;
      payload.cooperative = cooperative;
    } else {
      payload.orgName = orgName;
      payload.orgType = orgType;
      payload.address = address;
    }

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Registration failed.');
        setIsLoading(false);
        return;
      }

      router.push('/login?registered=true');
    } catch (err: any) {
      setError('Failed to connect to the registration server.');
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-center animate-fade" style={{ minHeight: 'calc(100vh - 120px)', padding: '3rem 1.5rem' }}>
      <div className="premium-card" style={{ width: '100%', maxWidth: '520px', padding: '2.5rem 2rem' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ background: 'var(--secondary-bg)', width: '55px', height: '55px', borderRadius: '50%', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem auto' }}>
            <Sprout size={28} />
          </div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--dark)' }}>Create Govi-Savi Account</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
            Join our fair-trade agricultural contract portal
          </p>
        </div>

        {/* Role Tab Selector */}
        <div style={{ display: 'flex', background: '#f1f5f9', padding: '4px', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
          <button
            type="button"
            style={{ flex: 1, padding: '0.6rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', backgroundColor: role === 'FARMER' ? 'white' : 'transparent', color: role === 'FARMER' ? 'var(--primary-hover)' : 'var(--muted)', boxShadow: role === 'FARMER' ? 'var(--shadow-sm)' : 'none', transition: 'var(--transition-fast)' }}
            onClick={() => setRole('FARMER')}
          >
            I am a Farmer
          </button>
          <button
            type="button"
            style={{ flex: 1, padding: '0.6rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', backgroundColor: role === 'BUYER' ? 'white' : 'transparent', color: role === 'BUYER' ? 'var(--primary-hover)' : 'var(--muted)', boxShadow: role === 'BUYER' ? 'white' : 'none', transition: 'var(--transition-fast)' }}
            onClick={() => setRole('BUYER')}
          >
            I am a Buyer
          </button>
        </div>

        {error && (
          <div className="badge badge-error" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', display: 'block', fontSize: '0.85rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Common Account Fields */}
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Bandara Senanayake"
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="e.g. name@domain.lk"
                className="input-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="text"
                placeholder="e.g. +94 77 123 4567"
                className="input-field"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Min. 8 characters"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Farmer Fields */}
          {role === 'FARMER' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', borderTop: '1px dashed var(--border)', paddingTop: '1.25rem' }}>
              <div className="form-group">
                <label htmlFor="nic" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <ShieldCheck size={16} style={{ color: 'var(--primary)' }} />
                  National Identity Card (NIC)
                </label>
                <input
                  id="nic"
                  type="text"
                  placeholder="e.g. 782345678V or 198512345678"
                  className="input-field"
                  value={nic}
                  onChange={(e) => setNic(e.target.value)}
                  required
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                  Supports 9 digits + letter (e.g. V) or new 12 digit format.
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label htmlFor="region">Agricultural Region</label>
                  <select
                    id="region"
                    className="input-field"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    {SRI_LANKA_REGIONS.map((reg) => (
                      <option key={reg.value} value={reg.value}>
                        {reg.label}
                      </option>
                    ))}
                    <option value="Other">Other Region</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="cooperative">Cooperative (Optional)</label>
                  <input
                    id="cooperative"
                    type="text"
                    placeholder="e.g. Ella Organic Coop"
                    className="input-field"
                    value={cooperative}
                    onChange={(e) => setCooperative(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Buyer Fields */}
          {role === 'BUYER' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', borderTop: '1px dashed var(--border)', paddingTop: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label htmlFor="orgName">Organization Name</label>
                  <input
                    id="orgName"
                    type="text"
                    placeholder="e.g. Lanka Exporters"
                    className="input-field"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="orgType">Organization Type</label>
                  <select
                    id="orgType"
                    className="input-field"
                    value={orgType}
                    onChange={(e) => setOrgType(e.target.value)}
                  >
                    <option value="Hotel">Hotel / Boutique Resort</option>
                    <option value="Exporter">Exporter</option>
                    <option value="Restaurant">Restaurant</option>
                    <option value="Other">Other Retailer</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address">Business Address</label>
                <input
                  id="address"
                  type="text"
                  placeholder="e.g. Galle Road, Colombo 03"
                  className="input-field"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.5rem', display: 'flex', gap: '0.5rem', fontSize: '1rem' }}
            disabled={isLoading}
          >
            <User size={18} />
            <span>{isLoading ? 'Creating Account...' : 'Register'}</span>
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.85rem', color: 'var(--muted)' }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="flex-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
        <p style={{ color: 'var(--muted)' }}>Loading registration form...</p>
      </div>
    }>
      <RegisterForm />
    </Suspense>
  );
}
