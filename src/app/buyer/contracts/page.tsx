'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { Truck, Calendar, User, Phone, CheckCircle, Clock, Package, RotateCw } from 'lucide-react';

interface TrackingEvent {
  time: string;
  status: string;
  msg: string;
}

interface DeliveryContract {
  id: string;
  status: string;
  trackingLogs: string;
  updatedAt: string;
  bid: {
    offeredPricePerKg: number;
    quantity: number;
    deliveryTerms: string;
    listing: {
      cropName: string;
      variety: string | null;
      expectedHarvestDate: string;
      region: string;
      farmer: {
        name: string;
        isVerified: boolean;
        cooperative: string | null;
        phone: string | null;
      };
    };
  };
}

export default function BuyerContractsPage() {
  const { data: session } = useSession();
  const [contracts, setContracts] = useState<DeliveryContract[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchContracts = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/buyer/contracts');
      if (res.ok) {
        const data = await res.json();
        setContracts(data);
      }
    } catch (e) {
      console.error('Error fetching buyer contracts:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session) {
      fetchContracts();
    }
  }, [session]);

  if (loading && contracts.length === 0) {
    return (
      <div className="app-container flex-center" style={{ minHeight: '400px', flexDirection: 'column', gap: '1rem' }}>
        <RotateCw size={36} className="animate-fade" style={{ animation: 'spin 1.5s linear infinite' }} />
        <p>Loading your contracts & shipment statuses...</p>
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
      <div>
        <span className="badge badge-info" style={{ marginBottom: '0.5rem' }}>LOGISTICS TRACKER</span>
        <h1 style={{ fontSize: '2.0rem' }}>My Pre-Purchase Contracts</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
          Track real-time shipment status, view contract terms, and access farmer contact details.
        </p>
      </div>

      {contracts.length === 0 ? (
        <div className="premium-card" style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--muted)' }}>
          <Package size={48} style={{ color: 'var(--muted-light)', marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>No Active Contracts</h3>
          <p style={{ fontSize: '0.95rem' }}>
            You haven\'t entered into any harvest contracts yet. Visit the produce marketplace to submit contract bids.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {contracts.map((contract) => {
            const harvestDate = new Date(contract.bid.listing.expectedHarvestDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            });

            const updatedTime = new Date(contract.updatedAt).toLocaleString();

            let logs: TrackingEvent[] = [];
            try {
              logs = JSON.parse(contract.trackingLogs);
            } catch (e) {
              logs = [];
            }

            const step = contract.status === 'PREPARING' ? 1 : contract.status === 'SHIPPED' ? 2 : 3;

            return (
              <div key={contract.id} className="premium-card" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
                
                {/* Left Side: Contract Specifications */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <span className="badge badge-success" style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', marginBottom: '0.5rem' }}>
                      CONTRACT CONFIRMED
                    </span>
                    <h2 style={{ fontSize: '1.4rem' }}>{contract.bid.listing.cropName}</h2>
                    {contract.bid.listing.variety && (
                      <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Variety: {contract.bid.listing.variety}</p>
                    )}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: '0.9rem' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block' }}>Contract Quantity</span>
                      <strong>{contract.bid.quantity} kg</strong>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block' }}>Agreed Price / kg</span>
                      <strong>LKR {contract.bid.offeredPricePerKg}</strong>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block' }}>Total Projected Value</span>
                      <strong style={{ color: 'var(--primary)' }}>
                        LKR {(contract.bid.offeredPricePerKg * contract.bid.quantity).toLocaleString()}
                      </strong>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block' }}>Estimated Harvest</span>
                      <strong>{harvestDate}</strong>
                    </div>
                  </div>

                  {/* Delivery specifications */}
                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--dark)', marginBottom: '0.25rem' }}>Contract Terms</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--muted)', fontStyle: 'italic', background: '#fcfdfd', padding: '0.5rem 0.75rem', borderLeft: '3px solid var(--secondary)', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0' }}>
                      "{contract.bid.deliveryTerms}"
                    </p>
                  </div>

                  {/* Farmer profile contact details */}
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <h4 style={{ fontSize: '0.9rem' }}>Farmer Cooperative Contact</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <User size={16} style={{ color: 'var(--primary)' }} />
                        <span><strong>{contract.bid.listing.farmer.name}</strong> ({contract.bid.listing.farmer.cooperative || 'Independent'})</span>
                      </div>
                      {contract.bid.listing.farmer.phone && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Phone size={16} style={{ color: 'var(--primary)' }} />
                          <a href={`tel:${contract.bid.listing.farmer.phone}`} style={{ color: 'var(--primary-hover)', fontWeight: 500 }}>
                            {contract.bid.listing.farmer.phone}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Side: Visual Delivery Stepper & Logs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderLeft: '1px solid var(--border)', paddingLeft: '2rem' }}>
                  <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Truck size={18} />
                    <span>Real-time Logistics Status</span>
                  </h3>

                  {/* Visual Stepper */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', margin: '0.5rem 0' }}>
                    {/* Background line */}
                    <div style={{ position: 'absolute', top: '15px', left: '10px', right: '10px', height: '3px', background: 'var(--border)', zIndex: 0 }} />
                    <div style={{ position: 'absolute', top: '15px', left: '10px', width: step === 1 ? '0%' : step === 2 ? '50%' : '100%', height: '3px', background: 'var(--primary)', zIndex: 0, transition: 'width 0.4s ease' }} />

                    {/* Step 1: PREPARING */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', zIndex: 1, position: 'relative', width: '30%' }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: step >= 1 ? 'var(--primary)' : 'white', border: '3px solid var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
                        {step >= 1 ? '✓' : '1'}
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: step === 1 ? 700 : 500, color: step === 1 ? 'var(--primary)' : 'var(--muted)', textAlign: 'center' }}>Preparing</span>
                    </div>

                    {/* Step 2: SHIPPED */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', zIndex: 1, position: 'relative', width: '30%' }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: step >= 2 ? 'var(--primary)' : 'white', border: `3px solid ${step >= 2 ? 'var(--primary)' : 'var(--border)'}`, color: step >= 2 ? 'white' : 'var(--muted-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
                        {step >= 2 ? '✓' : '2'}
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: step === 2 ? 700 : 500, color: step === 2 ? 'var(--primary)' : 'var(--muted)', textAlign: 'center' }}>Shipped</span>
                    </div>

                    {/* Step 3: DELIVERED */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', zIndex: 1, position: 'relative', width: '30%' }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: step >= 3 ? 'var(--primary)' : 'white', border: `3px solid ${step >= 3 ? 'var(--primary)' : 'var(--border)'}`, color: step >= 3 ? 'white' : 'var(--muted-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
                        {step >= 3 ? '✓' : '3'}
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: step === 3 ? 700 : 500, color: step === 3 ? 'var(--primary)' : 'var(--muted)', textAlign: 'center' }}>Delivered</span>
                    </div>
                  </div>

                  {/* Status update history logs */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: '#fafaf9', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--muted)', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '0.25rem' }}>
                      <span>Log Details</span>
                      <span>Last sync: {updatedTime}</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '180px', overflowY: 'auto', paddingRight: '0.25rem' }}>
                      {logs.slice().reverse().map((log, index) => (
                        <div key={index} style={{ borderLeft: '2px solid var(--primary)', paddingLeft: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                            <span className="badge badge-success" style={{ fontSize: '0.65rem', padding: '0.05rem 0.3rem' }}>{log.status}</span>
                            <span style={{ color: 'var(--muted-light)' }}>{new Date(log.time).toLocaleDateString()} {new Date(log.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <p style={{ fontSize: '0.8rem', color: 'var(--dark)' }}>{log.msg}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
