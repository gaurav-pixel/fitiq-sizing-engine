import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Search } from 'lucide-react';
import { LocaleListing } from '../../types';
import { LOCALE_LISTINGS } from './mockListings';
import { LocaleListingCard } from './LocaleListingCard';
import { ProductHealthCard } from './ProductHealthCard';
import { getRedemptionOptions } from '../../utils/greenCredits';

interface AmazonLocaleProps {
  greenCredits: number;
  addGreenCredits: (amount: number) => void;
  spendGreenCredits: (amount: number) => void;
  onBack: () => void;
  targetListingId?: string; // new
  onOpenGrading?: () => void;
}

export const AmazonLocale: React.FC<AmazonLocaleProps> = ({
  greenCredits,
  addGreenCredits,
  spendGreenCredits,
  onBack,
  targetListingId,
  onOpenGrading,
}) => {
  // Reference spendGreenCredits to satisfy compiler warnings
  if (false) {
    spendGreenCredits(0);
  }

  const [customListings] = useState<LocaleListing[]>(() => {
    const saved = localStorage.getItem('fitiq_custom_listings');
    return saved ? JSON.parse(saved) : [];
  });
  const allListings = [...customListings, ...LOCALE_LISTINGS];

  const [selectedListing, setSelectedListing] = useState<LocaleListing | null>(null);
  const [purchasedIds, setPurchasedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('fitiq_purchased_ids');
    return saved ? JSON.parse(saved) : [];
  });

  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!targetListingId) return;
    
    // search the FULL unfiltered list
    const match = allListings.find(l => l.listingId === targetListingId);
    if (!match) return;

    // reset filters so the target listing is visible
    setFilterCategory('All');
    setFilterGrade('All');

    // open its health card immediately
    setSelectedListing(match);

    // scroll to card after filters reset and re-render
    setTimeout(() => {
      const el = cardRefs.current[targetListingId];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-2', 'ring-[#00A651]', 'ring-offset-2', 'transition-all');
        setTimeout(() => {
          el.classList.remove('ring-2', 'ring-[#00A651]', 'ring-offset-2');
        }, 2500);
      }
    }, 150);
  }, [targetListingId]);

  useEffect(() => {
    localStorage.setItem('fitiq_purchased_ids', JSON.stringify(purchasedIds));
  }, [purchasedIds]);
  const [toast, setToast] = useState<string | null>(null);
  const [filterGrade, setFilterGrade] = useState<string>('All');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'price' | 'distance' | 'grade'>('distance');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleBuy = (creditsEarned: number, listingId: string) => {
    addGreenCredits(creditsEarned);
    setPurchasedIds(prev => [...prev, listingId]);
    setSelectedListing(null);
    triggerToast(`🌱 Purchase complete! You earned ${creditsEarned} Green Credits.`);
  };



  // Get redemption options once at render time
  const redemptionOptions = getRedemptionOptions(greenCredits);

  // Filter listings
  const filteredListings = allListings
    .filter(l => filterCategory === 'All' || l.category === filterCategory)
    .filter(l => filterGrade === 'All' || l.healthCard.conditionGrade === filterGrade)
    .filter(listing => {
      const matchesSearch = searchQuery === '' || 
        listing.productTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });

  // Sort listings
  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortBy === 'distance') {
      return a.distanceKm - b.distanceKm;
    } else if (sortBy === 'price') {
      return a.listingPrice - b.listingPrice;
    } else if (sortBy === 'grade') {
      const grades = ['A+', 'A', 'B', 'C'];
      return grades.indexOf(a.healthCard.conditionGrade) - grades.indexOf(b.healthCard.conditionGrade);
    }
    return 0;
  });

  // Wallet next tier calculations
  const nextTier = redemptionOptions.find(r => !r.isUnlocked) || redemptionOptions[redemptionOptions.length - 1];
  const prevTierCredits = redemptionOptions.filter(r => r.isUnlocked).slice(-1)[0]?.creditsRequired || 0;
  const progressPercent = nextTier.creditsRequired === prevTierCredits ? 100 : Math.min(
    100,
    Math.max(
      0,
      ((greenCredits - prevTierCredits) / (nextTier.creditsRequired - prevTierCredits)) * 100
    )
  );

  return (
    <div className="bg-[#EAEDED] min-h-screen text-[#0F1111] antialiased select-text pb-28">
      
      {/* 1. Header Navigation Bar - Authentic Amazon India Navbar */}
      <header className="bg-[#131921] text-white select-none">
        <div className="max-w-[1440px] mx-auto px-4 py-1.5 flex items-center justify-between gap-4">
          


          {/* Logo with smile */}
          <div className="flex items-center cursor-pointer select-none">
            <button onClick={() => onBack?.()} className="flex flex-col items-start leading-none focus:outline-none">
              <span style={{ fontFamily: 'Arial, sans-serif', fontSize: '22px', fontWeight: '400', color: '#FFFFFF', letterSpacing: '-0.5px', lineHeight: '1' }}>
                amazon
              </span>
              <svg width="68" height="10" viewBox="0 0 68 10" fill="none" style={{ marginTop: '-1px' }}>
                <path d="M2 5 Q20 12 34 7 Q48 2 66 8" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                <path d="M60 5 L66 8 L61 10" fill="#FF9900"/>
              </svg>
            </button>
          </div>

          {/* Delivery Location pin */}
          <div className="hidden md:flex items-center gap-1.5 pl-3 hover:ring-1 hover:ring-white py-1.5 px-2 rounded cursor-pointer leading-tight">
            <MapPin className="w-4.5 h-4.5 text-white mt-1.5" />
            <div>
              <span className="text-[11px] text-gray-300 block font-normal">Deliver to Cedrixx</span>
              <span className="text-[13px] font-bold block">Lucknow 226001</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 flex items-center bg-[#E3E6E6] rounded overflow-hidden focus-within:ring-2 focus-within:ring-[#FF9900] h-10 max-w-xl mx-auto">
            <select className="bg-[#F3F3F3] text-gray-700 text-xs px-3.5 h-full border-r border-gray-300 outline-none cursor-pointer hover:bg-gray-200">
              <option>Amazon Locale</option>
            </select>
            <input
              type="text"
              placeholder="Search Amazon Locale..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-3 h-full text-sm text-[#0F1111] outline-none bg-white font-normal"
            />
            <button className="bg-[#FEBD69] hover:bg-[#F3A847] px-6 h-full transition-colors flex items-center justify-center">
              <Search className="w-5 h-5 text-[#131921]" />
            </button>
          </div>

          {/* Green Credits wallet status */}
          <div className="flex items-center gap-5 font-bold">
            <div className="flex items-center hover:ring-1 hover:ring-white py-1.5 px-3 rounded-full bg-[#37475A]/40 border border-[#37475A]">
              <span className="text-emerald-400 font-extrabold text-sm mr-1">🌱</span>
              <span className="text-xs text-amber-400 block font-black uppercase tracking-wider">
                {greenCredits} credits
              </span>
            </div>
          </div>

        </div>

        {/* Sub Nav Bar */}
        <div className="bg-[#232F3E] text-xs text-gray-100 py-1.5 px-4 font-semibold select-none border-t border-[#1a232f]">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="hover:underline cursor-pointer font-extrabold">All Second-Life</span>
              <span className="hover:underline cursor-pointer">Near Me</span>
              <span className="hover:underline cursor-pointer">Free Pickup Listings</span>
              <span className="hover:underline cursor-pointer">Highest Graded</span>
              <span className="hover:underline cursor-pointer">Your Contributions</span>
              <span className="text-gray-500">|</span>
              <button
                onClick={() => onOpenGrading?.()}
                className="text-gray-100 hover:text-[#FF9900] cursor-pointer font-semibold transition-colors"
              >
                Return Grader
              </button>
            </div>
            <div className="hidden lg:block text-xs font-bold text-[#FF9900] hover:underline cursor-pointer">
              Eco-Friendly Delivery Option Active
            </div>
          </div>
        </div>
      </header>

      {/* Main View Area */}
      <main className="max-w-[1200px] mx-auto px-4 py-6 space-y-4">
        
        {/* Title Section */}
        <div className="bg-white border border-[#D5D9D9] p-4 rounded-md shadow-sm">
          <h1 className="text-2xl font-black text-gray-950 flex items-center gap-2">
            Amazon Locale
          </h1>
          <p className="text-sm font-semibold text-[#007185] mt-1">
            Second-life products certified by AI · Near you in Lucknow, UP
          </p>
        </div>

        {/* Two-column layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
          
          {/* Left Column: Filters, Sorting, and Listings */}
          <div className="space-y-4">
            
            {/* Filters and Sorting bar */}
            <div className="bg-white border border-[#D5D9D9] p-4 rounded-md shadow-sm space-y-4 select-none">
              
              {/* Category filter pills */}
              <div className="flex items-center gap-2 flex-wrap pb-3 border-b border-gray-100">
                <span className="text-xs font-bold text-gray-500 mr-1 uppercase">Category:</span>
                {['All', 'Shoes', 'Electronics', 'Books', 'Clothing', 'Furniture', 'Kitchen'].map(category => {
                  const isActive = filterCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => setFilterCategory(category)}
                      className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all border ${
                        isActive
                          ? 'bg-[#007185] text-white border-transparent shadow-sm'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Grade and Sort Row */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Grade filter pills */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-gray-500 mr-1 uppercase">Filter Grade:</span>
                  {['All', 'A+', 'A', 'B'].map(grade => {
                    const isActive = filterGrade === grade;
                    return (
                      <button
                        key={grade}
                        onClick={() => setFilterGrade(grade)}
                        className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all border ${
                          isActive
                            ? 'bg-[#007185] text-white border-transparent shadow-sm'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'
                        }`}
                      >
                        {grade}
                      </button>
                    );
                  })}
                </div>

                {/* Sort dropdown */}
                <div className="flex items-center gap-2">
                  <label htmlFor="sortBySelect" className="text-xs font-bold text-gray-500 uppercase">Sort By:</label>
                  <select
                    id="sortBySelect"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="border border-[#D5D9D9] bg-white rounded p-1.5 text-xs font-extrabold focus:outline-none focus:ring-1 focus:ring-[#007185] cursor-pointer"
                  >
                    <option value="distance">By Distance (Nearest)</option>
                    <option value="price">By Price (Lowest first)</option>
                    <option value="grade">By Condition (A+ first)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Listings Grid */}
            {sortedListings.length === 0 ? (
              <div className="bg-white border border-[#D5D9D9] p-8 text-center rounded-md">
                <p className="text-sm font-semibold text-gray-500">No listings match this filter. Try a different grade.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sortedListings.map(listing => (
                  <div
                    key={listing.listingId}
                    ref={el => { cardRefs.current[listing.listingId] = el; }}
                  >
                    <LocaleListingCard
                      listing={listing}
                      onOpenCard={setSelectedListing}
                      isPurchased={purchasedIds.includes(listing.listingId)}
                    />
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Right Column: Sticky Wallet Card */}
          <div className="lg:sticky lg:top-4 h-fit bg-white border border-[#D5D9D9] rounded-md shadow-sm p-4 space-y-4">
            
            {/* Header: 🌱 Your Green Credits + current balance */}
            <div className="border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2 text-[#007600] font-black text-sm">
                <span>🌱</span>
                <span>Your Green Credits</span>
              </div>
              <div className="text-3xl font-black text-emerald-600 mt-1">
                {greenCredits === 0 ? (
                  <span className="text-xs text-gray-400 font-semibold italic">
                    Buy a second-life item to earn your first credits
                  </span>
                ) : (
                  <>
                    {greenCredits} <span className="text-xs font-bold text-gray-500">credits</span>
                  </>
                )}
              </div>
            </div>

            {/* Progress bar to next reward tier */}
            <div className="bg-emerald-50/50 p-3 rounded border border-emerald-100/50">
              <div className="flex justify-between items-center text-[10px] font-bold text-gray-700 mb-1 leading-tight">
                <span className="truncate pr-1">{nextTier.label}</span>
                <span className="text-[#007600] flex-shrink-0">{greenCredits}/{nextTier.creditsRequired}</span>
              </div>
              {/* Progress bar */}
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>

            {/* Status Tiers list */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Status Tiers</span>
              <div className="space-y-2 pr-1">
                {redemptionOptions.map((option, index) => (
                  <div
                    key={index}
                    className={`p-2.5 rounded border flex flex-col gap-1.5 text-xs transition-all ${
                      option.isUnlocked
                        ? 'bg-[#EDFDFF] border-[#007185] text-[#007185]'
                        : 'bg-gray-50 border-gray-200 opacity-60 text-gray-500'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="min-w-0 pr-1 leading-tight">
                        <p className="font-extrabold text-[12px]">{option.tierName}</p>
                        <p className="font-semibold text-[10px] mt-0.5 text-gray-600">{option.label}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        {option.isUnlocked ? (
                          <span className="text-[10px] font-extrabold text-white bg-[#007185] px-2 py-0.5 rounded-full">
                            Active
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-gray-500 bg-gray-200 px-2 py-0.5 rounded-full">
                            {option.creditsRequired} credits
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-[10px] space-y-0.5 mt-1 font-medium text-gray-700">
                      {option.perks.map((perk, i) => (
                        <div key={i} className="flex items-start gap-1">
                          <span className="text-[#007185] font-bold">✓</span>
                          <span>{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Product Health Card Modal */}
      {selectedListing !== null && (
        <ProductHealthCard
          listing={selectedListing}
          onClose={() => setSelectedListing(null)}
          onBuy={(credits) => handleBuy(credits, selectedListing.listingId)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 right-6 z-[10000] bg-[#0F1111] text-white border border-emerald-500 px-4 py-3 rounded-lg shadow-2xl flex items-center gap-2 max-w-sm animate-fade-in border-l-4">
          <span className="text-emerald-500 font-extrabold">🌱</span>
          <p className="text-xs font-semibold leading-snug">{toast}</p>
        </div>
      )}

    </div>
  );
};
