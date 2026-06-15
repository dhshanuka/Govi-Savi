'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import ListingCard, { Listing } from '@/components/ListingCard';
import BidModal from '@/components/BidModal';
import { Search, Filter, Sprout, ShieldCheck, MapPin, CheckCircle, RotateCw } from 'lucide-react';
import { SRI_LANKA_REGIONS } from '@/lib/regions';

export default function BuyerDashboard() {
  const { data: session } = useSession();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState('All');
  
  // Modal states
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  const fetchListings = async () => {
    try {
      setLoading(true);
      const url = `/api/listings?region=${regionFilter}&search=${search}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.ok ? await res.json() : [];
        setListings(data);
      }
    } catch (e) {
      console.error('Error loading crop listings:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, [regionFilter, search]);

  const handleBidSubmit = async (bidData: { offeredPricePerKg: number; quantity: number; deliveryTerms: string }) => {
    if (!selectedListing) return;

    try {
      const res = await fetch(`/api/listings/${selectedListing.id}/bids`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bidData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit bid.');
      }

      alert('Your contract offer has been submitted! The farmer cooperative will review it.');
      fetchListings(); // Reload listings to update state
    } catch (err: any) {
      throw err;
    }
  };

  if (loading && listings.length === 0) {
    return (
      <div className="app-container flex-center" style={{ minHeight: '400px', flexDirection: 'column', gap: '1rem' }}>
        <RotateCw size={36} className="animate-fade" style={{ animation: 'spin 1.5s linear infinite' }} />
        <p>Loading available fresh harvests...</p>
        <style jsx global>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="app-container animate-fade" style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Title */}
      <div>
        <span className="badge badge-info" style={{ marginBottom: '0.5rem' }}>BUYER PROFILE</span>
        <h1 style={{ fontSize: '2.0rem' }}>Sri Lanka Produce Marketplace</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
          Browse fresh, organic, high-quality upcoming crops and place direct contracting agreements.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="premium-card" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem', flex: 1, minWidth: '280px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', top: '50%', left: '0.75rem', transform: 'translateY(-50%)', color: 'var(--muted-light)' }} />
            <input
              type="text"
              placeholder="Search crops (e.g. Cinnamon, Mango)..."
              className="input-field"
              style={{ width: '100%', paddingLeft: '2.5rem' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', fontWeight: 600 }}>
            <Filter size={16} />
            <span>Region:</span>
          </div>
          <select
            className="input-field"
            style={{ padding: '0.5rem 1rem', minWidth: '150px', maxWidth: '240px' }}
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
          >
            <option value="All">All Regions</option>
            {SRI_LANKA_REGIONS.map((reg) => (
              <option key={reg.value} value={reg.value}>
                {reg.label}
              </option>
            ))}
            <option value="Other">Other Region</option>
          </select>
        </div>
      </div>

      {/* Listing Grid */}
      {listings.length === 0 ? (
        <div className="premium-card" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
          <Sprout size={48} style={{ color: 'var(--muted-light)', marginBottom: '1.1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>No Harvests Found</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>
            We couldn\'t find any active listings matching your filters. Try adjusting your search query.
          </p>
        </div>
      ) : (
        <div className="cards-grid">
          {listings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              currentUserRole="BUYER"
              currentUserId={session?.user?.id}
              onBidClick={setSelectedListing}
            />
          ))}
        </div>
      )}

      {/* Bidding Modal Overlay */}
      {selectedListing && (
        <BidModal
          listing={selectedListing}
          onClose={() => setSelectedListing(null)}
          onSubmit={handleBidSubmit}
        />
      )}
    </div>
  );
}
