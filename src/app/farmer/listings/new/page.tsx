'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sprout, ArrowLeft, Calendar, Tag, Scale, MapPin, AlignLeft } from 'lucide-react';
import Link from 'next/link';
import { SRI_LANKA_REGIONS } from '@/lib/regions';

export default function NewListingPage() {
  const router = useRouter();
  const [cropName, setCropName] = useState('');
  const [variety, setVariety] = useState('');
  const [quantity, setQuantity] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [harvestDate, setHarvestDate] = useState('');
  const [description, setDescription] = useState('');
  const [region, setRegion] = useState('Uva');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (parseFloat(quantity) <= 0 || parseFloat(minPrice) <= 0) {
      setError('Quantity and price must be greater than zero.');
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/listings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cropName,
          variety,
          quantity,
          minPricePerKg: minPrice,
          expectedHarvestDate: harvestDate,
          description,
          region,
        }),
      });

      const data = await res.ok ? await res.json() : null;

      if (!res.ok) {
        const errData = await res.json();
        setError(errData.error || 'Failed to create listing.');
        setIsLoading(false);
        return;
      }

      router.push('/farmer');
    } catch (err: any) {
      setError('Could not connect to server.');
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container animate-fade" style={{ padding: '3rem 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Back Link */}
        <Link href="/farmer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', color: 'var(--muted)', fontWeight: 600 }}>
          <ArrowLeft size={16} />
          <span>Back to Dashboard</span>
        </Link>

        {/* Form Container */}
        <div className="premium-card" style={{ padding: '2.5rem 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '1.5rem' }}>
            <Sprout size={28} />
            <h1 style={{ fontSize: '1.6rem' }}>Post Harvest Listing</h1>
          </div>

          {error && (
            <div className="badge badge-error" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', display: 'block', fontSize: '0.85rem' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label htmlFor="cropName">Crop Name</label>
                <input
                  id="cropName"
                  type="text"
                  placeholder="e.g. Ceylon Cinnamon"
                  className="input-field"
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="variety">Variety / Grade</label>
                <input
                  id="variety"
                  type="text"
                  placeholder="e.g. Alba Grade"
                  className="input-field"
                  value={variety}
                  onChange={(e) => setVariety(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label htmlFor="quantity" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Scale size={15} />
                  Quantity (kg)
                </label>
                <input
                  id="quantity"
                  type="number"
                  placeholder="e.g. 250"
                  className="input-field"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="minPrice" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Tag size={15} />
                  Min Price per Kg (LKR)
                </label>
                <input
                  id="minPrice"
                  type="number"
                  placeholder="e.g. 2400"
                  className="input-field"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label htmlFor="harvestDate" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Calendar size={15} />
                  Expected Harvest Date
                </label>
                <input
                  id="harvestDate"
                  type="date"
                  className="input-field"
                  value={harvestDate}
                  onChange={(e) => setHarvestDate(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="region" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={15} />
                  Harvest Region
                </label>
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
            </div>

            <div className="form-group">
              <label htmlFor="description" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <AlignLeft size={15} />
                Detailed Description & Grading Specs
              </label>
              <textarea
                id="description"
                placeholder="Describe your soil methods, organic certificates, coop collection process, and how you grade quality."
                className="input-field"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                style={{ resize: 'vertical', minHeight: '80px' }}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '0.5rem', fontSize: '1rem' }}
              disabled={isLoading}
            >
              {isLoading ? 'Publishing Listing...' : 'Publish Listing'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
