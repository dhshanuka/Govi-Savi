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
      <div className="app-container flex-center loading-state">
        <RotateCw size={36} className="spinner" />
        <p>Loading available fresh harvests...</p>
      </div>
    );
  }

  return (
    <div className="app-container page-content animate-fade">
      <div className="page-header">
        <span className="badge badge-info">BUYER PROFILE</span>
        <h1>Sri Lanka Produce Marketplace</h1>
        <p>
          Browse fresh, organic, high-quality upcoming crops and place direct contracting agreements.
        </p>
      </div>

      <div className="premium-card toolbar">
        <div className="search-input-wrap">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search crops (e.g. Cinnamon, Mango)..."
            className="input-field search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <Filter size={16} />
          <span>Region:</span>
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

      {listings.length === 0 ? (
        <div className="premium-card empty-state">
          <Sprout size={48} />
          <h3>No Harvests Found</h3>
          <p>
            We couldn&apos;t find any active listings matching your filters. Try adjusting your search query.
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
