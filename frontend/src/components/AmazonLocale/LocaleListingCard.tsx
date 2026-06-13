import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { LocaleListing } from '../../types';

interface LocaleListingCardProps {
  listing: LocaleListing;
  onOpenCard: (listing: LocaleListing) => void;
  isPurchased?: boolean;
}

export const LocaleListingCard: React.FC<LocaleListingCardProps> = ({
  listing,
  onOpenCard,
  isPurchased = false,
}) => {
  const [imageError, setImageError] = useState(false);
  const {
    productTitle,
    brand,
    imageUrl,
    size,
    distanceKm,
    sellerInitials,
    sellerRating,
    listingPrice,
    healthCard,
  } = listing;

  const {
    conditionGrade,
    conditionLabel,
    originalMrp,
    co2SavedKg,
    greenCreditsOnPurchase,
  } = healthCard;

  const discountPercent = Math.round(((originalMrp - listingPrice) / originalMrp) * 100);

  // Grade color class selection
  let gradeClass = 'grade-badge-a';
  if (conditionGrade === 'A+') {
    gradeClass = 'grade-badge-ap';
  } else if (conditionGrade === 'A') {
    gradeClass = 'grade-badge-a';
  } else if (conditionGrade === 'B') {
    gradeClass = 'grade-badge-b';
  } else if (conditionGrade === 'C') {
    gradeClass = 'grade-badge-c';
  }

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const fill = i <= Math.floor(rating) ? '#FFA41C' : i - 0.5 <= rating ? '#FFA41C' : '#D5D9D9';
      stars.push(
        <Star key={i} className="w-2.5 h-2.5 inline-block mr-0.5" fill={fill} stroke={fill} />
      );
    }
    return stars;
  };

  return (
    <div
      onClick={() => !isPurchased && onOpenCard(listing)}
      className={`relative bg-white border border-[#D5D9D9] rounded p-4 flex flex-col justify-between transition-all select-none ${
        isPurchased
          ? 'opacity-75 cursor-default'
          : 'cursor-pointer hover:shadow-md hover:border-[#8D9090]'
      }`}
    >
      {/* Top Row: Image & Metadata */}
      <div>
        <div className="flex gap-3 justify-between items-start">
          {imageError ? (
            <div className="w-20 h-20 rounded bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-2xl flex-shrink-0">
              {brand.charAt(0)}
            </div>
          ) : (
            <img
              src={imageUrl}
              alt={productTitle}
              onError={() => setImageError(true)}
              className="w-20 h-20 object-contain rounded flex-shrink-0 bg-white border border-gray-100 p-0.5"
            />
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-black text-gray-800">{brand}</span>
              <span className="bg-gray-100 text-[#0F1111] px-1.5 py-0.5 rounded text-[10px] font-bold">
                {size}
              </span>
            </div>
            <h4 className="text-xs text-gray-700 leading-tight mt-1 line-clamp-2 font-medium">
              {productTitle}
            </h4>
          </div>

          <span className="bg-[#EDFDFF] border border-[#007185] text-[#007185] text-[10px] px-2 py-0.5 font-bold rounded-full flex-shrink-0">
            {distanceKm.toFixed(1)} km away
          </span>
        </div>

        {/* Condition Grade Badge */}
        <div className="mt-3">
          <span className={`inline-block px-2.5 py-1 rounded text-xs font-black normal-case ${gradeClass}`}>
            Grade {conditionGrade} · {conditionLabel}
          </span>
        </div>

        {/* Pricing Row */}
        <div className="flex items-baseline gap-2 mt-3">
          <span className="text-lg font-black text-[#B12704]">
            ₹{listingPrice.toLocaleString('en-IN')}
          </span>
          <span className="text-xs text-gray-400 line-through">
            ₹{originalMrp.toLocaleString('en-IN')}
          </span>
          <span className="text-xs font-extrabold text-[#007600]">
            ({discountPercent}% off)
          </span>
        </div>

        {/* Green Credits & CO2 Summary */}
        <div className="mt-3 pt-2 border-t border-gray-100 space-y-1 text-xs">
          <p className="text-[#007600] font-black flex items-center gap-1 text-[11px]">
            🌱 Earn {greenCreditsOnPurchase.totalCredits} credits on purchase
          </p>
          <p className="text-gray-500 font-semibold flex items-center gap-1 text-[10px]">
            🌍 {co2SavedKg.toFixed(1)}kg CO₂ saved
          </p>
        </div>
      </div>

      {/* Bottom Footer Row */}
      <div className="mt-4 pt-2 border-t border-gray-100 flex justify-between items-center text-xs">
        {isPurchased ? (
          <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 px-3 py-1 rounded text-xs font-bold">
            Purchased ✓
          </span>
        ) : (
          <span className="text-[#007185] hover:text-[#C7511F] font-bold hover:underline">
            View Health Card →
          </span>
        )}

        {/* Seller Info badge */}
        <div className="flex items-center gap-1.5 text-right">
          <div className="w-5 h-5 rounded-full bg-[#232F3E] text-white flex items-center justify-center text-[9px] font-bold">
            {sellerInitials}
          </div>
          <div className="text-[10px] leading-none text-gray-500 font-semibold">
            <div>Verified Seller · {sellerInitials}</div>
            <div className="flex items-center justify-end mt-0.5">
              {renderStars(sellerRating)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
