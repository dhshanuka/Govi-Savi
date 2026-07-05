'use client';

import { useState } from 'react';
import { X, DollarSign, Scale, MessageSquare } from 'lucide-react';
import { Listing } from './ListingCard';

interface BidModalProps {
  listing: Listing;
  onClose: () => void;
  onSubmit: (data: { offeredPricePerKg: number; quantity: number; deliveryTerms: string }) => Promise<void>;
}

export default function BidModal({ listing, onClose, onSubmit }: BidModalProps) {
  const [offeredPrice, setOfferedPrice] = useState<number>(listing.minPricePerKg);
  const [quantity, setQuantity] = useState<number>(listing.quantity);
  const [deliveryTerms, setDeliveryTerms] = useState<string>('Standard pickup from regional cooperative point.');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (offeredPrice < listing.minPricePerKg) {
      setError(`Your offer must be at least the minimum price of LKR ${listing.minPricePerKg}/kg.`);
      return;
    }

    if (quantity <= 0) {
      setError('Quantity must be greater than 0.');
      return;
    }

    if (!deliveryTerms.trim()) {
      setError('Please provide contract delivery terms.');
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit({
        offeredPricePerKg: offeredPrice,
        quantity,
        deliveryTerms,
      });
      onClose();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to submit contract offer.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay animate-fade" onClick={onClose} role="presentation">
      <div
        className="glass-panel modal-panel animate-slide"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bid-modal-title"
      >
        <button onClick={onClose} className="modal-close" aria-label="Close">
          <X size={20} />
        </button>

        <h2 id="bid-modal-title" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>
          Make Contract Offer
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>
          Place an offer for <strong>{listing.cropName}</strong> by Farmer <strong>{listing.farmer.name}</strong>.
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <DollarSign size={16} />
              Offered Price per Kg (LKR)
            </label>
            <input
              type="number"
              className="input-field"
              value={offeredPrice}
              onChange={(e) => setOfferedPrice(Number(e.target.value))}
              min={listing.minPricePerKg}
              required
            />
            <span className="form-hint">Minimum required: LKR {listing.minPricePerKg}/kg</span>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Scale size={16} />
              Offered Quantity (kg)
            </label>
            <input
              type="number"
              className="input-field"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              max={listing.quantity}
              min={1}
              required
            />
            <span className="form-hint">Total available: {listing.quantity} kg</span>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <MessageSquare size={16} />
              Delivery &amp; Contract Terms
            </label>
            <textarea
              className="input-field"
              value={deliveryTerms}
              onChange={(e) => setDeliveryTerms(e.target.value)}
              rows={4}
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button type="button" onClick={onClose} className="btn btn-outline" style={{ flex: 1 }} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Offer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
