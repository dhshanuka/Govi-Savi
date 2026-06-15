'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import ListingCard, { Listing } from '@/components/ListingCard';
import { Sprout, TrendingUp, Handshake, ShoppingBag, PlusCircle, RotateCw, Truck } from 'lucide-react';
import Link from 'next/link';

interface ActiveContract {
  id: string;
  status: string;
  trackingLogs: string;
  bid: {
    offeredPricePerKg: number;
    quantity: number;
    buyer: {
      name: string;
      orgName: string | null;
    };
    listing: {
      cropName: string;
      region: string;
    };
  };
}

export default function FarmerDashboard() {
  const { data: session } = useSession();
  const router = useRouter();
  const [listings, setListings] = useState<Listing[]>([]);
  const [contracts, setContracts] = useState<ActiveContract[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingContractId, setUpdatingContractId] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<string>('SHIPPED');
  const [trackingMsg, setTrackingMsg] = useState<string>('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch Farmer's listings
      const listRes = await fetch('/api/listings');
      const listData = await listRes.json();
      
      // Filter listings for this farmer on client side for convenience or update route
      // For a localized coop portal, we retrieve all listings then filter or build a dedicated endpoint.
      // Let's filter by the logged-in farmer's id.
      if (session?.user?.id) {
        const farmerListings = listData.filter((item: any) => item.farmerId === session.user.id);
        setListings(farmerListings);
      }

      // Fetch active contracts (contracts/deliveries)
      const devRes = await fetch('/api/farmer/contracts');
      if (devRes.ok) {
        const devData = await devRes.json();
        setContracts(devData);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session) {
      fetchDashboardData();
    }
  }, [session]);

  const handleAcceptBid = async (bidId: string) => {
    if (!confirm('Are you sure you want to accept this contract offer? This will close the listing to other buyers.')) return;
    try {
      const res = await fetch(`/api/bids/${bidId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'ACCEPT' }),
      });
      if (res.ok) {
        alert('Contract accepted successfully! Delivery tracking has been initialized.');
        fetchDashboardData();
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to accept bid.');
      }
    } catch (e) {
      alert('Failed to submit response.');
    }
  };

  const handleRejectBid = async (bidId: string) => {
    if (!confirm('Are you sure you want to decline this bid?')) return;
    try {
      const res = await fetch(`/api/bids/${bidId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'REJECT' }),
      });
      if (res.ok) {
        alert('Bid declined.');
        fetchDashboardData();
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to reject bid.');
      }
    } catch (e) {
      alert('Failed to submit response.');
    }
  };

  const handleUpdateDelivery = async (e: React.FormEvent, deliveryId: string) => {
    e.preventDefault();
    if (!trackingMsg.trim()) {
      alert('Please enter a tracking status message.');
      return;
    }

    try {
      const res = await fetch(`/api/contracts/${deliveryId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, message: trackingMsg }),
      });
      if (res.ok) {
        alert('Delivery status updated successfully!');
        setUpdatingContractId(null);
        setTrackingMsg('');
        fetchDashboardData();
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to update status.');
      }
    } catch (e) {
      alert('Error updating status.');
    }
  };

  // Stats calculation
  const totalListings = listings.length;
  const activeListings = listings.filter((l) => l.status === 'ACTIVE').length;
  const contractedListings = listings.filter((l) => l.status === 'CONTRACTED' || l.status === 'COMPLETED').length;
  
  // Calculate projected earnings from accepted bids
  const projectedEarnings = contracts.reduce((acc, curr) => {
    return acc + (curr.bid.offeredPricePerKg * curr.bid.quantity);
  }, 0);

  if (loading && listings.length === 0) {
    return (
      <div className="app-container flex-center" style={{ minHeight: '400px', flexDirection: 'column', gap: '1rem' }}>
        <RotateCw size={36} className="animate-fade" style={{ animation: 'spin 1.5s linear infinite' }} />
        <p>Loading dashboard metrics...</p>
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
      {/* Header Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span className="badge badge-success" style={{ marginBottom: '0.5rem' }}>FARMER PROFILE</span>
          <h1 style={{ fontSize: '2rem' }}>Cooperative Dashboard</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
            Manage listings, accept pre-harvest contract offers, and update shipment logs.
          </p>
        </div>
        <Link href="/farmer/listings/new" className="btn btn-primary">
          <PlusCircle size={18} />
          <span>Post New Harvest</span>
        </Link>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <div className="premium-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ background: 'var(--secondary-bg)', padding: '0.75rem', borderRadius: '12px', color: 'var(--primary)' }}>
            <Sprout size={24} />
          </div>
          <div>
            <h4 style={{ color: 'var(--muted)', fontSize: '0.85rem', fontWeight: 500 }}>Active Harvests</h4>
            <span style={{ fontSize: '1.75rem', fontWeight: 700 }}>{activeListings}</span>
          </div>
        </div>

        <div className="premium-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ background: 'var(--secondary-bg)', padding: '0.75rem', borderRadius: '12px', color: 'var(--primary)' }}>
            <Handshake size={24} />
          </div>
          <div>
            <h4 style={{ color: 'var(--muted)', fontSize: '0.85rem', fontWeight: 500 }}>Active Contracts</h4>
            <span style={{ fontSize: '1.75rem', fontWeight: 700 }}>{contracts.filter(c => c.status !== 'DELIVERED').length}</span>
          </div>
        </div>

        <div className="premium-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ background: 'var(--secondary-bg)', padding: '0.75rem', borderRadius: '12px', color: 'var(--primary)' }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <h4 style={{ color: 'var(--muted)', fontSize: '0.85rem', fontWeight: 500 }}>Projected Value</h4>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>
              LKR {projectedEarnings.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
        {/* Listings Section */}
        <div>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem', borderBottom: '2px solid var(--border)', paddingBottom: '0.5rem' }}>My Crop Listings</h2>
          {listings.length === 0 ? (
            <div className="premium-card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <Sprout size={48} style={{ color: 'var(--muted-light)', marginBottom: '1rem' }} />
              <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>You haven\'t posted any harvests yet.</p>
              <Link href="/farmer/listings/new" className="btn btn-primary" style={{ display: 'inline-flex' }}>
                Post Your First Harvest
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {listings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  currentUserRole="FARMER"
                  currentUserId={session?.user?.id}
                  onAcceptBid={handleAcceptBid}
                  onRejectBid={handleRejectBid}
                />
              ))}
            </div>
          )}
        </div>

        {/* Deliveries & Tracking Management Section */}
        <div>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem', borderBottom: '2px solid var(--border)', paddingBottom: '0.5rem' }}>Active Deliveries</h2>
          {contracts.length === 0 ? (
            <div className="premium-card" style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--muted)' }}>
              <Truck size={48} style={{ color: 'var(--muted-light)', marginBottom: '1rem' }} />
              <p>No active contracts under delivery tracking yet. Accept a buyer bid to begin shipping.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {contracts.map((contract) => {
                const parseLogs = () => {
                  try {
                    return JSON.parse(contract.trackingLogs);
                  } catch (e) {
                    return [];
                  }
                };
                const logs = parseLogs();
                const latestLog = logs[logs.length - 1];

                return (
                  <div key={contract.id} className="premium-card" style={{ padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <h3 style={{ fontSize: '1.05rem' }}>{contract.bid.listing.cropName}</h3>
                      <span className={`badge ${contract.status === 'DELIVERED' ? 'badge-success' : 'badge-info'}`}>
                        {contract.status}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.85rem', color: 'var(--muted)', display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '1rem' }}>
                      <span><strong>Buyer:</strong> {contract.bid.buyer.orgName || contract.bid.buyer.name}</span>
                      <span><strong>Total Value:</strong> LKR {(contract.bid.offeredPricePerKg * contract.bid.quantity).toLocaleString()}</span>
                      <span><strong>Latest Update:</strong> {latestLog?.msg || 'Initialized'} ({new Date(latestLog?.time).toLocaleDateString()})</span>
                    </div>

                    {/* Delivery Status Modifiers */}
                    {contract.status !== 'DELIVERED' && (
                      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                        {updatingContractId === contract.id ? (
                          <form onSubmit={(e) => handleUpdateDelivery(e, contract.id)} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                              <label style={{ fontSize: '0.8rem' }}>Set New Status</label>
                              <select
                                className="input-field"
                                style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                                value={newStatus}
                                onChange={(e) => setNewStatus(e.target.value)}
                              >
                                <option value="SHIPPED">SHIPPED - En Route</option>
                                <option value="DELIVERED">DELIVERED - Received by Buyer</option>
                              </select>
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                              <label style={{ fontSize: '0.8rem' }}>Status Log Message</label>
                              <input
                                type="text"
                                className="input-field"
                                style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                                placeholder="e.g., Shipped via Badulla Coop truck. Expected arrival Colombo tomorrow."
                                value={trackingMsg}
                                onChange={(e) => setTrackingMsg(e.target.value)}
                                required
                              />
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <button
                                type="submit"
                                className="btn btn-primary"
                                style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem', flex: 1 }}
                              >
                                Save Status
                              </button>
                              <button
                                type="button"
                                className="btn btn-outline"
                                style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}
                                onClick={() => setUpdatingContractId(null)}
                              >
                                Cancel
                              </button>
                            </div>
                          </form>
                        ) : (
                          <button
                            onClick={() => {
                              setUpdatingContractId(contract.id);
                              setNewStatus(contract.status === 'PREPARING' ? 'SHIPPED' : 'DELIVERED');
                            }}
                            className="btn btn-secondary"
                            style={{ width: '100%', padding: '0.5rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}
                          >
                            <Truck size={16} />
                            <span>Update Shipment Info</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
