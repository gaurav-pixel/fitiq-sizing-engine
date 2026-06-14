import React from 'react';
import { Star } from 'lucide-react';
import { SearchResult } from '../../types';

interface SearchResultCardProps {
  result: SearchResult;
  ecoModeOn: boolean;
  onOpenLocale: (localeListingId?: string) => void; // navigates to locale view
}

export const SearchResultCard: React.FC<SearchResultCardProps> = ({
  result,
  ecoModeOn,
  onOpenLocale,
}) => {
  const isElevated = ecoModeOn && !!result.localeListingId;

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const fill = i <= Math.floor(rating) ? '#FFA41C' : i - 0.5 <= rating ? '#FFA41C' : '#D5D9D9';
      stars.push(
        <Star key={i} className="w-3.5 h-3.5 inline-block mr-0.5" fill={fill} stroke={fill} />
      );
    }
    return stars;
  };

  return (
    <div
      className={`border border-[#D5D9D9] rounded p-3 bg-white flex flex-col justify-between transition-all ${
        isElevated ? 'border-l-4 border-l-[#00A651] bg-[#F0FFF4] eco-card-elevated' : ''
      }`}
    >
      <div>
        {/* EcoMode Green Banner at top */}
        {isElevated && (
          <div className="bg-[#00A651] text-white text-[10px] font-bold px-2 py-1 rounded-t -mx-3 -mt-3 mb-2 flex items-center justify-between">
            <span>🌱 ECOMODE — SECOND LIFE AVAILABLE</span>
            <span>{result.localeDistanceKm}km · Grade {result.localeGrade}</span>
          </div>
        )}

        {/* Product Image */}
        <div className="w-full h-36 flex items-center justify-center mb-2 bg-white rounded">
          <img
            src={result.imageUrl}
            alt={result.title}
            className="w-full h-36 object-contain"
          />
        </div>

        {/* Brand */}
        <div className="text-[11px] text-gray-500 font-medium uppercase tracking-wide">
          {result.brand}
        </div>

        {/* Title */}
        <h3 className="text-sm font-medium text-[#0F1111] line-clamp-2 mt-0.5 leading-snug">
          {result.title}
        </h3>

        {/* Star Rating & Review Count */}
        <div className="flex items-center gap-1 mt-1 text-xs select-none">
          <div className="flex items-center">{renderStars(result.rating)}</div>
          <span className="text-[#007185] hover:underline cursor-pointer">
            {result.reviewCount.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Price & Prime Badge */}
        <div className="mt-2 flex items-baseline flex-wrap gap-1.5">
          <span className="text-lg font-bold text-[#0F1111]">
            ₹{result.amazonPrice.toLocaleString('en-IN')}
          </span>
          <span className="text-xs text-gray-500 line-through">
            M.R.P: ₹{result.mrp.toLocaleString('en-IN')}
          </span>
          {result.isPrime && (
            <span className="text-[11px] text-[#00A8E8] font-bold italic ml-1 select-none">
              ✓ prime
            </span>
          )}
        </div>

        {/* Second-life available pill */}
        {result.localeListingId && (
          <button
            onClick={() => onOpenLocale(result.localeListingId)}
            className="flex items-center gap-1 text-[11px] text-[#007185] hover:underline mt-1 font-medium text-left"
          >
            🌱 Second-life available {result.localeDistanceKm}km away · Grade {result.localeGrade}
          </button>
        )}
      </div>

      <div>
        {/* Amazon Locale Price block if elevated */}
        {isElevated && (
          <div className="mt-2 p-2 bg-white rounded border border-[#00A651]">
            <div className="text-[10px] text-[#007185] font-semibold uppercase tracking-wide">
              Amazon Locale Price
            </div>
            <div className="text-lg font-bold text-[#00A651]">
              ₹{result.localePrice?.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-gray-500">
              vs ₹{result.amazonPrice.toLocaleString('en-IN')} new · Save ₹
              {((result.amazonPrice) - (result.localePrice ?? 0)).toLocaleString('en-IN')}
            </div>
            <button
              onClick={() => onOpenLocale(result.localeListingId)}
              className="mt-1 w-full text-xs bg-[#00A651] text-white py-1.5 rounded font-semibold hover:bg-[#007a3d] transition-colors"
            >
              View on Amazon Locale →
            </button>
          </div>
        )}

        {/* Add to Cart button */}
        <button className="amz-btn-cart w-full py-1.5 text-xs font-semibold mt-2.5">
          Add to Cart
        </button>
      </div>
    </div>
  );
};
