import { Calendar, MapPin, Tag, ShieldCheck, Scale } from 'lucide-react';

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
  const hasBidded = listing.bids?.some((bid) => bid.buyerId === currentUserId);

  return (
    <div className="premium-card listing-card">
      <div className="listing-card-header">
        <div>
          <h3 className="listing-card-title">{listing.cropName}</h3>
          {listing.variety && (
            <span className="listing-variety">Variety: {listing.variety}</span>
          )}
        </div>

        <span
          className={`badge ${
            isActive ? 'badge-success' : isContracted ? 'badge-info' : 'badge-warning'
          }`}
        >
          {listing.status}
        </span>
      </div>

      <p className="listing-description">{listing.description}</p>

      <div className="listing-attrs">
        <div className="listing-attr">
          <MapPin size={16} />
          <span>{listing.region}</span>
        </div>
        <div className="listing-attr">
          <Calendar size={16} />
          <span>Harvest: {harvestDate}</span>
        </div>
        <div className="listing-attr">
          <Scale size={16} />
          <strong>Qty: {listing.quantity} kg</strong>
        </div>
        <div className="listing-attr">
          <Tag size={16} />
          <strong>Min: LKR {listing.minPricePerKg}/kg</strong>
        </div>
      </div>

      <div className="listing-farmer">
        <div>
          <span className="listing-farmer-label">Listed by Farmer</span>
          <div className="listing-farmer-name">{listing.farmer.name}</div>
          {listing.farmer.cooperative && (
            <span className="listing-cooperative">{listing.farmer.cooperative}</span>
          )}
        </div>

        {listing.farmer.isVerified && (
          <div className="badge badge-success" style={{ gap: '0.25rem', padding: '0.2rem 0.5rem', flexShrink: 0 }}>
            <ShieldCheck size={14} />
            <span>NIC Verified</span>
          </div>
        )}
      </div>

      {currentUserRole === 'FARMER' && listing.bids && listing.bids.length > 0 && (
        <div className="bid-panel">
          <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            Received Bids ({listing.bids.length})
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {listing.bids.map((bid) => (
              <div key={bid.id} className="bid-item">
                <div className="bid-item-header">
                  <span>{bid.buyer.orgName || bid.buyer.name}</span>
                  <span className="bid-item-price">LKR {bid.offeredPricePerKg}/kg</span>
                </div>
                <div className="bid-item-meta">
                  Quantity: {bid.quantity} kg | Terms: {bid.deliveryTerms}
                </div>
                {isActive && (
                  <div className="bid-actions">
                    <button
                      onClick={() => onAcceptBid && onAcceptBid(bid.id)}
                      className="btn btn-primary"
                      style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', flex: 1 }}
                    >
                      Accept Contract
                    </button>
                    {onRejectBid && (
                      <button
                        onClick={() => onRejectBid(bid.id)}
                        className="btn btn-outline"
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', color: 'var(--error)' }}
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

      {currentUserRole === 'BUYER' && (
        <div style={{ marginTop: '0.25rem' }}>
          {isActive ? (
            hasBidded ? (
              <button className="btn btn-outline" style={{ width: '100%' }} disabled>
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
            <button className="btn btn-outline" style={{ width: '100%' }} disabled>
              {isContracted ? 'Contract Closed' : 'Completed'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
