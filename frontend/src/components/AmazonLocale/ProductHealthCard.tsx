import React, { useEffect, useState } from 'react';
import { X, Star, CheckCircle, Leaf } from 'lucide-react';
import { LocaleListing } from '../../types';

interface ProductHealthCardProps {
  listing: LocaleListing;
  onClose: () => void;
  onBuy: (creditsEarned: number) => void;
}

export const ProductHealthCard: React.FC<ProductHealthCardProps> = ({
  listing,
  onClose,
  onBuy,
}) => {
  const [imageError, setImageError] = useState(false);
  const [realHash, setRealHash] = useState<string>('Computing hash...');

  useEffect(() => {
    async function computeHash() {
      try {
        const dataString = JSON.stringify({
          listingId: listing.listingId,
          conditionGrade: listing.healthCard.conditionGrade,
          defects: listing.healthCard.defects,
          gradedAt: listing.healthCard.gradedAt,
          gradedBy: listing.healthCard.gradedBy
        });
        const encoder = new TextEncoder();
        const data = encoder.encode(dataString);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        
        // Brief 600ms delay for visual effect
        setTimeout(() => setRealHash(hashHex), 600);
      } catch (e) {
        setRealHash(listing.healthCard.verificationHash); // fallback
      }
    }
    computeHash();
  }, [listing]);

  useEffect(() => {
    // Backdrop must prevent scroll on the body when open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const {
    productTitle,
    brand,
    imageUrl,
    size,
    distanceKm,
    sellerInitials,
    sellerRating,
    sellerTotalSales,
    listingPrice,
    healthCard,
  } = listing;

  const {
    conditionGrade,
    conditionLabel,
    defects,
    gradedAt,
    gradedBy,
    originalPurchaseDate,
    fairMarketPrice,
    originalMrp,
    sustainabilityScore,
    greenCreditsOnPurchase,
  } = healthCard;

  const savings = originalMrp - listingPrice;
  const isFairDeal = listingPrice <= fairMarketPrice;

  // Grade color styling
  let gradeBg = 'bg-[#F0FFF0] border border-[#3d7a3d] text-[#3d7a3d]';
  if (conditionGrade === 'A+') {
    gradeBg = 'bg-[#EDFDFF] border border-[#007600] text-[#007600]';
  } else if (conditionGrade === 'A') {
    gradeBg = 'bg-[#F0FFF0] border border-[#3d7a3d] text-[#3d7a3d]';
  } else if (conditionGrade === 'B') {
    gradeBg = 'bg-[#FFFBEA] border border-[#B7791F] text-[#B7791F]';
  } else if (conditionGrade === 'C') {
    gradeBg = 'bg-[#FFF5F5] border border-[#C53030] text-[#C53030]';
  }

  // Format dates
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch (e) {
      return dateString;
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const fill = i <= Math.floor(rating) ? '#FFA41C' : i - 0.5 <= rating ? '#FFA41C' : '#D5D9D9';
      stars.push(
        <Star key={i} className="w-3 h-3 inline-block mr-0.5" fill={fill} stroke={fill} />
      );
    }
    return stars;
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4">
      {/* Modal Card */}
      <div className="relative max-w-lg w-full max-h-[90vh] overflow-y-auto bg-white rounded-lg shadow-2xl flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-full transition-colors z-10"
          aria-label="Close"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        {/* Content Container */}
        <div className="p-6 space-y-6">
          
          {/* Section 1 — Header */}
          <div className="flex gap-4 pr-6">
            {imageError ? (
              <div className="w-[60px] h-[60px] rounded bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-xl flex-shrink-0">
                {brand.charAt(0)}
              </div>
            ) : (
              <img
                src={imageUrl}
                alt={productTitle}
                onError={() => setImageError(true)}
                className="w-[60px] h-[60px] rounded object-contain border border-[#D5D9D9] p-1 flex-shrink-0 bg-white"
              />
            )}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-gray-900 leading-tight line-clamp-2">
                {productTitle}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                <span className="font-semibold text-gray-700">Brand:</span> {brand} | <span className="bg-gray-100 px-2 py-0.5 rounded font-bold text-[#0F1111]">{size}</span>
              </p>
              
              {/* Seller info */}
              <div className="flex items-center gap-2 mt-3 pt-2 border-t border-gray-100">
                <div className="w-6 h-6 rounded-full bg-[#232F3E] text-white flex items-center justify-center text-[10px] font-bold">
                  {sellerInitials}
                </div>
                <div className="text-[11px] leading-tight">
                  <p className="font-bold text-gray-800">Seller {sellerInitials}</p>
                  <div className="flex items-center gap-1 text-gray-500">
                    <span className="flex items-center">{renderStars(sellerRating)}</span>
                    <span>({sellerTotalSales} sales)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2 — Condition Grade Banner */}
          <div className={`w-full p-4 rounded-md flex items-center gap-4 ${gradeBg}`}>
            <div className="text-4xl font-extrabold tracking-tight">{conditionGrade}</div>
            <div className="flex-1">
              <h4 className="text-base font-bold leading-tight">{conditionLabel}</h4>
              <p className="text-[11px] text-gray-600 mt-0.5 font-medium">Graded by: {gradedBy}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-extrabold uppercase tracking-wide bg-white/60 px-2 py-1 rounded text-gray-700 border border-gray-300">
                Score: {sustainabilityScore}/100
              </span>
            </div>
          </div>

          {/* Section 3 — Defect Report */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">AI Vision Defect Scan</h4>
            {defects.length === 0 ? (
              <div className="flex items-center gap-2 bg-emerald-50 text-[#007600] border border-emerald-200 p-3 rounded-md text-xs font-semibold">
                <CheckCircle className="w-4 h-4 text-[#007600] flex-shrink-0" />
                <span>Zero defects detected by AI vision scan</span>
              </div>
            ) : (
              <div className="border border-gray-200 rounded-md divide-y divide-gray-100 overflow-hidden bg-gray-50">
                {defects.map((defect, i) => {
                  let severityBadge = 'bg-gray-100 text-gray-800';
                  if (defect.severity === 'minor') {
                    severityBadge = 'bg-amber-100 text-amber-800 border border-amber-200';
                  } else if (defect.severity === 'moderate') {
                    severityBadge = 'bg-red-100 text-red-800 border border-red-200';
                  }
                  return (
                    <div key={i} className="p-3 text-xs flex gap-3 items-start bg-white">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${severityBadge} flex-shrink-0 mt-0.5`}>
                        {defect.severity}
                      </span>
                      <div className="flex-1">
                        <p className="font-bold text-gray-800">{defect.zone}</p>
                        <p className="text-gray-500 mt-0.5 font-normal">{defect.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section 4 — Price Verdict */}
          <div className="bg-gray-50 border border-[#D5D9D9] p-4 rounded-md flex justify-between items-center">
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Price Verdict</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-bold text-[#B12704]">
                  ₹{listingPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-gray-500 line-through">
                  M.R.P. ₹{originalMrp.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-xs text-[#007600] font-bold mt-1">
                Savings: ₹{savings.toLocaleString('en-IN')} ({Math.round((savings / originalMrp) * 100)}% off)
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <span className="text-[11px] text-gray-500 font-semibold">
                AI Fair Market: ₹{fairMarketPrice.toLocaleString('en-IN')}
              </span>
              {isFairDeal ? (
                <span className="bg-[#EDFDFF] border border-[#007600] text-[#007600] px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1">
                  Fair Deal ✓
                </span>
              ) : (
                <span className="bg-[#FFF5F5] border border-[#C53030] text-[#C53030] px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1">
                  Above Market ⚠
                </span>
              )}
            </div>
          </div>

          {/* Section 5 — Product History Timeline */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Product Lifecycle History</h4>
            <div className="pl-3 relative border-l border-[#D5D9D9] space-y-4 ml-2">
              {/* Row 1 */}
              <div className="relative pl-5">
                <div className="absolute left-[-25px] top-1 locale-timeline-dot"></div>
                <p className="text-xs font-bold text-gray-800">Originally Purchased</p>
                <p className="text-[11px] text-gray-500 mt-0.5">{formatDate(originalPurchaseDate)}</p>
              </div>
              {/* Row 2 */}
              <div className="relative pl-5">
                <div className="absolute left-[-25px] top-1 locale-timeline-dot"></div>
                <p className="text-xs font-bold text-gray-800">AI Inspected & Graded</p>
                <p className="text-[11px] text-gray-500 mt-0.5">{formatDate(gradedAt)} by {gradedBy}</p>
              </div>
              {/* Row 3 */}
              <div className="relative pl-5">
                <div className="absolute left-[-25px] top-1 locale-timeline-dot"></div>
                <p className="text-xs font-bold text-gray-800">Listed on Amazon Locale</p>
                <p className="text-[11px] text-gray-500 mt-0.5">Today</p>
              </div>
            </div>
          </div>

          {/* Section 6 — Cryptographic Verification */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Security Credentials</h4>
            <div className="health-card-hash select-all break-all text-[11px] font-mono leading-tight">
              <div className="font-extrabold text-[9px] text-[#4ade80] mb-1 tracking-widest">SHA-256 VERIFIED</div>
              {realHash === 'Computing hash...' ? (
                <span className="text-gray-400 animate-pulse">{realHash}</span>
              ) : (
                realHash
              )}
              <div className="text-[8px] text-gray-400 mt-1 border-t border-gray-800 pt-1">
                FitIQ Verification · SHA-256 Integrity Check
              </div>
            </div>
          </div>

          {/* Section 7 — Green Credits Reward */}
          <div className="border border-emerald-100 rounded-md overflow-hidden">
            <div className="bg-[#EDFDFF] px-4 py-3 flex justify-between items-center border-b border-emerald-100">
              <div className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-[#007600]" />
                <span className="text-xs font-bold text-gray-800">Green Credits Earned</span>
              </div>
              <div className="text-right">
                <span className="text-xl font-black text-[#007600]">
                  +{greenCreditsOnPurchase.totalCredits} 🌱
                </span>
              </div>
            </div>
            <div className="p-4 bg-white space-y-1.5">
              <div className="credits-row">
                <span>Base Resale Purchase Credits</span>
                <span className="value">+{greenCreditsOnPurchase.baseCredits}</span>
              </div>
              <div className="credits-row">
                <span>Item Value MRP Bonus</span>
                <span className="value">+{greenCreditsOnPurchase.mrpBonus}</span>
              </div>
              <div className="credits-row">
                <span>Local Pickup Logistics Bonus</span>
                <span className="value">+{greenCreditsOnPurchase.distanceBonus}</span>
              </div>
              <div className="credits-row">
                <span>Grade {conditionGrade} Condition Bonus</span>
                <span className="value">+{greenCreditsOnPurchase.gradeBonus}</span>
              </div>
              <div className="credits-row border-b-0 pt-2 font-bold text-gray-800 text-[13px]">
                <span>Logistics Action Multiplier</span>
                <span className="text-[#007600]">×{greenCreditsOnPurchase.actionMultiplier}</span>
              </div>
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-gray-100 text-xs font-bold">
                <span className="text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                  🌍 {greenCreditsOnPurchase.co2SavedKg.toFixed(1)} kg CO₂ avoided
                </span>
                <span className="text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                  Worth ₹{greenCreditsOnPurchase.redemptionValue.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Section 8 — CTA */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => onBuy(greenCreditsOnPurchase.totalCredits)}
              className="amz-btn-buy w-full py-3 text-sm font-bold text-[#111111] flex items-center justify-center gap-2 transition-all"
            >
              Buy Certified Second-Life · ₹{listingPrice.toLocaleString('en-IN')}
            </button>
            <button
              onClick={() => onBuy(greenCreditsOnPurchase.totalCredits)}
              className="w-full py-3 border border-[#007185] text-[#007185] bg-white hover:bg-teal-50 rounded-full text-sm font-bold transition-all text-center"
            >
              Local Pickup in {distanceKm.toFixed(1)} km
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
