import { Calendar, MapPin, Tag, ShieldCheck, Scale, DollarSign } from 'lucide-react';

export interface Farmer {
  name: string;
  isVerified: boolean;
  region?: string | null;
  cooperative?: string | null;
  phone?: string | null;
}

export interface Bid {
  id: string;
  buyerId: string;
  offeredPricePerKg: number;
  quantity: number;
  deliveryTerms: string;
  status: string;
  buyer: {
    name: string;
    orgName: string | null;
    phone: string | null;
  };
}

export interface Listing {
  id: string;
  cropName: string;
  variety: string | null;
  quantity: number;
  minPricePerKg: number;
  expectedHarvestDate: string | Date;
  description: string;
  region: string;
  status: string;
  farmer: Farmer;
  bids?: Bid[];
}

interface ListingCardProps {
  listing: Listing;
  currentUserRole?: string;
  currentUserId?: string;
  onBidClick?: (listing: Listing) => void;
  onAcceptBid?: (bidId: string) => void;
  onRejectBid?: (bidId: string) => void;
}

export default function ListingCard({
  listing,
  currentUserRole,
  currentUserId,
  onBidClick,
  onAcceptBid,
  onRejectBid,
}: ListingCardProps) {
  const harvestDate = new Date(listing.expectedHarvestDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const isActive = listing.status === 'ACTIVE';
  const isContracted = listing.status === 'CONTRACTED';
  const isCompleted = listing.status === 'COMPLETED';

  // Check if current buyer has already bidded
  const hasBidded = listing.bids?.some(bid => bid.buyerId === currentUserId);

  return (
    <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
      {/* Header Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--dark)' }}>{listing.cropName}</h3>
          {listing.variety && (
            <span style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 500 }}>
              Variety: {listing.variety}
            </span>
          )}
        </div>
        
        {/* Status Badge */}
        <span className={`badge ${
          isActive ? 'badge-success' : isContracted ? 'badge-info' : 'badge-warning'
        }`}>
          {listing.status}
        </span>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: '1.4' }}>
        {listing.description}
      </p>

      {/* Attributes Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', padding: '0.75rem', background: 'rgba(0,0,0,0.02)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MapPin size={16} style={{ color: 'var(--primary)' }} />
          <span>{listing.region}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Calendar size={16} style={{ color: 'var(--primary)' }} />
          <span>Harvest: {harvestDate}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Scale size={16} style={{ color: 'var(--primary)' }} />
          <strong>Qty: {listing.quantity} kg</strong>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Tag size={16} style={{ color: 'var(--primary)' }} />
          <strong>Min Price: LKR {listing.minPricePerKg}/kg</strong>
        </div>
      </div>

      {/* Farmer Profile Box */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '0.75rem', marginTop: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--muted-light)' }}>Listed by Farmer</span>
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{listing.farmer.name}</span>
          {listing.farmer.cooperative && (
            <span style={{ fontSize: '0.75rem', color: 'var(--primary-hover)' }}>{listing.farmer.cooperative}</span>
          )}
        </div>

        {listing.farmer.isVerified && (
          <div className="badge badge-success" style={{ gap: '0.25rem', padding: '0.2rem 0.5rem' }}>
            <ShieldCheck size={14} />
            <span>NIC Verified</span>
          </div>
        )}
      </div>

      {/* Bids Panel (Visible to Farmer Owner) */}
      {currentUserRole === 'FARMER' && listing.bids && listing.bids.length > 0 && (
        <div style={{ borderTop: '1px dashed var(--border)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
          <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Received Bids ({listing.bids.length})</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {listing.bids.map((bid) => (
              <div key={bid.id} style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                  <span>{bid.buyer.orgName || bid.buyer.name}</span>
                  <span style={{ color: 'var(--primary)' }}>LKR {bid.offeredPricePerKg}/kg</span>
                </div>
                <div style={{ color: 'var(--muted)', marginTop: '0.25rem', fontSize: '0.8rem' }}>
                  Quantity: {bid.quantity} kg | Terms: {bid.deliveryTerms}
                </div>
                {isActive && (
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <button
                      onClick={() => onAcceptBid && onAcceptBid(bid.id)}
                      className="btn btn-primary"
                      style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', borderRadius: '4px', flex: 1 }}
                    >
                      Accept Contract
                    </button>
                    {onRejectBid && (
                      <button
                        onClick={() => onRejectBid(bid.id)}
                        className="btn btn-outline"
                        style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', borderRadius: '4px', color: 'var(--error)' }}
                      >
                        Decline
                      </button>
                    )}
                  </div>
                )}
                {bid.status === 'ACCEPTED' && (
                  <div className="badge badge-success" style={{ marginTop: '0.5rem', width: '100%', justifyContent: 'center' }}>
                    Contract Accepted
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bid Actions (Visible to Buyers) */}
      {currentUserRole === 'BUYER' && (
        <div style={{ marginTop: '0.5rem' }}>
          {isActive ? (
            hasBidded ? (
              <button className="btn btn-outline" style={{ width: '100%', cursor: 'not-allowed' }} disabled>
                Bid Submitted
              </button>
            ) : (
              <button
                onClick={() => onBidClick && onBidClick(listing)}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Make Contract Offer
              </button>
            )
          ) : (
            <button className="btn btn-outline" style={{ width: '100%', cursor: 'not-allowed' }} disabled>
              {isContracted ? 'Contract Closed' : 'Completed'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
