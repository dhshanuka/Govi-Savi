'use client';

import { useState } from 'react';
import { Calendar, MapPin, Scale, Tag, ShieldCheck, Check } from 'lucide-react';

interface MockCrop {
  id: string;
  name: string;
  variety: string;
  province: string;
  district: string;
  quantity: number;
  reservePrice: number;
  currentBid: number;
  bidsCount: number;
  harvestDate: string;
  cooperative: string;
  isPremium: boolean;
  description: string;
}

const INITIAL_CROPS: MockCrop[] = [
  {
    id: '1',
    name: 'Ceylon Cinnamon (Grade Alba)',
    variety: 'Alba Premium',
    province: 'Central',
    district: 'Matale',
    quantity: 1500,
    reservePrice: 1800,
    currentBid: 2150,
    bidsCount: 6,
    harvestDate: 'Sep 2026',
    cooperative: 'Matale Organic Spice Growers',
    isPremium: true,
    description: 'Ultra-thin, highly prized quills with a sweet, delicate aroma. Hand-rolled by multi-generational family growers.',
  },
  {
    id: '2',
    name: 'White Pepper (Organic)',
    variety: 'Kandy Bold',
    province: 'Central',
    district: 'Kandy',
    quantity: 800,
    reservePrice: 2400,
    currentBid: 2600,
    bidsCount: 4,
    harvestDate: 'Oct 2026',
    cooperative: 'Kandy District Spice Co-op',
    isPremium: false,
    description: 'Fully ripened red pepper berries, soaked and decorticated, yielding clean spicy profiles for exports.',
  },
  {
    id: '3',
    name: 'Jaffna Red Onions',
    variety: 'Local Red onion',
    province: 'Northern',
    district: 'Jaffna',
    quantity: 3000,
    reservePrice: 380,
    currentBid: 430,
    bidsCount: 8,
    harvestDate: 'Aug 2026',
    cooperative: 'Jaffna Peninsula Agriculture Society',
    isPremium: false,
    description: 'Highly pungent, small red onions harvested from dry-zone red clay soils, rich in flavor.',
  },
  {
    id: '4',
    name: 'Ceylon Tea (FBOP1 Grade)',
    variety: 'High Grown Artisanal',
    province: 'Uva',
    district: 'Badulla',
    quantity: 2500,
    reservePrice: 1600,
    currentBid: 1850,
    bidsCount: 5,
    harvestDate: 'Nov 2026',
    cooperative: 'Ella Organic Tea Smallholders',
    isPremium: true,
    description: 'Artisanal whole leaf tea with flowery orange pekoe tips, grown under cool mist conditions.',
  },
  {
    id: '5',
    name: 'Ceylon Cardamom (Green)',
    variety: 'LG1 Extra Bold',
    province: 'Southern',
    district: 'Galle',
    quantity: 600,
    reservePrice: 3800,
    currentBid: 4100,
    bidsCount: 3,
    harvestDate: 'Oct 2026',
    cooperative: 'Southern Spices Farmers Guild',
    isPremium: true,
    description: 'Plump green pods harvested in mid-elevation wet forest reserves. Premium quality and essential oil content.',
  },
];

const PROVINCES = ['All', 'Central', 'Northern', 'Southern', 'Uva'];

export default function PreHarvestLedger() {
  const [activeTab, setActiveTab] = useState('All');
  const [crops, setCrops] = useState<MockCrop[]>(INITIAL_CROPS);
  const [lastBiddedId, setLastBiddedId] = useState<string | null>(null);

  const filteredCrops = activeTab === 'All' 
    ? crops 
    : crops.filter(c => c.province === activeTab);

  const handlePlaceBid = (id: string) => {
    setCrops(prevCrops => 
      prevCrops.map(crop => {
        if (crop.id === id) {
          const increase = Math.floor(crop.reservePrice * 0.05); // 5% bid increment
          return {
            ...crop,
            currentBid: crop.currentBid + increase,
            bidsCount: crop.bidsCount + 1
          };
        }
        return crop;
      })
    );
    setLastBiddedId(id);
    setTimeout(() => setLastBiddedId(null), 1500);
  };

  return (
    <div className="ledger-container">
      <div className="ledger-header">
        <h2 className="ledger-title">Ceylon Pre-Harvest Ledger</h2>
        <p className="ledger-subtitle">
          Real-time pre-harvest contracting board. Registered boutique buyers and exporters can bid directly on verified cooperative crops prior to harvest, securing supply while guaranteeing fair farmer pricing.
        </p>
      </div>

      <div className="ledger-tabs">
        {PROVINCES.map(tab => (
          <button
            key={tab}
            className={`ledger-tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab} {tab !== 'All' ? 'Province' : ''}
          </button>
        ))}
      </div>

      <div className="ledger-grid">
        {filteredCrops.map(crop => {
          // Calculate percentage over reserve price for the progress bar
          const maxTarget = crop.reservePrice * 1.5;
          const currentOverReserve = crop.currentBid - crop.reservePrice;
          const targetRange = maxTarget - crop.reservePrice;
          const percentage = Math.min(100, Math.max(10, Math.floor((currentOverReserve / targetRange) * 100)));
          
          const isJustBidded = lastBiddedId === crop.id;

          return (
            <div key={crop.id} className="ledger-card">
              <div className="ledger-card-header">
                <div>
                  <h3 className="ledger-crop-name">{crop.name}</h3>
                  <div className="ledger-variety">{crop.variety}</div>
                </div>
                <div className={`ledger-stamp ${crop.isPremium ? 'ledger-stamp-gold' : ''}`}>
                  {crop.isPremium ? '★ Premium' : 'NIC Verified'}
                </div>
              </div>

              <p className="ledger-description">{crop.description}</p>

              <div className="ledger-stats">
                <div className="ledger-stat-row">
                  <span className="ledger-stat-label">
                    <MapPin size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                    Origin
                  </span>
                  <span className="ledger-stat-value">{crop.district}, {crop.province}</span>
                </div>

                <div className="ledger-stat-row">
                  <span className="ledger-stat-label">
                    <Scale size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                    Target Yield
                  </span>
                  <span className="ledger-stat-value">{crop.quantity.toLocaleString()} kg</span>
                </div>

                <div className="ledger-stat-row">
                  <span className="ledger-stat-label">
                    <Calendar size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                    Est. Harvest
                  </span>
                  <span className="ledger-stat-value">{crop.harvestDate}</span>
                </div>

                <div className="ledger-stat-row">
                  <span className="ledger-stat-label">
                    <Tag size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                    Reserve Price
                  </span>
                  <span className="ledger-stat-value">LKR {crop.reservePrice}/kg</span>
                </div>
              </div>

              <div className="ledger-progress-container">
                <div className="ledger-stat-row">
                  <span className="ledger-stat-label" style={{ fontWeight: 600 }}>Active High Bid</span>
                  <span 
                    className="ledger-stat-value" 
                    style={{ 
                      color: isJustBidded ? 'var(--success)' : 'var(--primary)', 
                      fontSize: '1rem',
                      transition: 'color 0.2s ease'
                    }}
                  >
                    LKR {crop.currentBid.toLocaleString()}/kg
                  </span>
                </div>
                <div className="ledger-progress-track">
                  <div 
                    className="ledger-progress-bar" 
                    style={{ 
                      width: `${percentage}%`,
                      background: crop.isPremium ? 'linear-gradient(90deg, var(--primary) 0%, #D4AF37 100%)' : 'linear-gradient(90deg, var(--secondary) 0%, var(--primary) 100%)'
                    }}
                  />
                </div>
                <div className="ledger-bids-count">
                  {crop.bidsCount} pre-harvest bids placed
                </div>
              </div>

              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontStyle: 'italic', marginTop: '0.25rem' }}>
                Listed by: {crop.cooperative}
              </div>

              <div className="ledger-action">
                <button 
                  onClick={() => handlePlaceBid(crop.id)} 
                  className="ledger-btn"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    background: isJustBidded ? 'linear-gradient(135deg, var(--success) 0%, #15602d 100%)' : undefined
                  }}
                >
                  {isJustBidded ? (
                    <>
                      <Check size={16} />
                      Bid Registered!
                    </>
                  ) : (
                    'Place Demo Bid'
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
