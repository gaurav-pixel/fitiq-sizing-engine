import React, { useState } from 'react';
import { X, Sparkles, ChevronRight, Footprints } from 'lucide-react';
import { RecommendInput, RecommendResult } from '../../types';
import { apiService } from '../../services/api';
import { RecommendationResult } from './RecommendationResult';

interface FitIQWidgetProps {
  productBrand: string;
  productName: string;
  availableSizes?: string[];
  category?: 'Shoes' | 'T-Shirts' | 'Shirts' | 'Jeans' | 'Jackets';
  onClose: () => void;
  onSelectSize: (result: RecommendResult) => void;
}

const SIZE_OPTIONS_BY_CATEGORY: Record<string, string[]> = {
  'Shoes': ['UK 6', 'UK 6.5', 'UK 7', 'UK 7.5', 'UK 8', 'UK 8.5', 'UK 9', 'UK 9.5', 'UK 10', 'UK 10.5', 'UK 11', 'UK 12'],
  'Jeans': ['28', '30', '32', '34', '36', '38'],
  'default': ['XS', 'S', 'M', 'L', 'XL', 'XXL']
};

const BRAND_OPTIONS_BY_CATEGORY: Record<string, string[]> = {
  'Shoes': ['Nike', 'Adidas', 'Puma', 'New Balance'],
  'Jeans': ["Levi's", 'Zara'],
  'T-Shirts': ['Nike', 'Adidas', 'Zara', "Levi's"],
  'Shirts': ['Nike', 'Adidas', 'Zara', "Levi's"],
  'Jackets': ['Nike', 'Adidas', 'Zara', "Levi's"],
};

const PAST_PURCHASES_CONTEXT: Record<string, { prompt: string; items: string[]; recText: string }> = {
  'Shoes': {
    prompt: "Hi! Based on your past footwear orders, I'll help you find the right fit for this model. You previously purchased:",
    items: ["Nike Air Max 90 (UK 9)", "Puma Velocity Nitro (UK 9)"],
    recText: "Normally, a Nike UK 9 translates to UK 10 in this Adidas shoe. Let's confirm — which fits best?"
  },
  'Jeans': {
    prompt: "Hi! Based on your past denim purchases, I'll help you find the right waist & inseam. You previously bought:",
    items: ["Levi's 511 Jeans (Size 32)", "Zara Regular Fit Jeans (Size 32)"],
    recText: "Usually, a Zara 32 translates to Size 32 in Levi's. Let's confirm — which fits best?"
  },
  'Jackets': {
    prompt: "Hi! Based on your past outerwear purchases, I'll help you select the best fit. You previously bought:",
    items: ["Zara Windbreaker (Size M)", "H&M Puffer Jacket (Size L)"],
    recText: "Usually, an H&M L translates to Zara M/L. Let's confirm — which fits best?"
  },
  'Default': {
    prompt: "Hi! Based on your past apparel purchases, I'll help you select the best fit. You previously bought:",
    items: ["Nike Dri-FIT Shirt (Size M)", "Zara Slim Fit Shirt (Size M)"],
    recText: "Typically, a Nike M translates to Size M or L depending on fit preference. Let's confirm — which fits best?"
  }
};

const WIDTH_OPTIONS = [
  { value: 'narrow', label: 'Narrow', icon: '◁' },
  { value: 'standard', label: 'Standard', icon: '◇' },
  { value: 'wide', label: 'Wide', icon: '▷' },
];

const RufusAvatarIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Orange speech bubble */}
    <path 
      d="M42,17 A25,25 0 0,1 67,42 A25,25 0 0,1 42,67 C30,67 22,71 12,75 C16,67 15,59 15,56 A25,25 0 0,1 17,42 A25,25 0 0,1 42,17 Z" 
      fill="#FF5F00"
    />
    {/* Blue speech bubble */}
    <path 
      d="M66,51 A17,17 0 0,1 83,68 A17,17 0 0,1 66,85 C58,85 52,88 45,91 C48,85 47,80 47,78 A17,17 0 0,1 49,68 A17,17 0 0,1 66,51 Z" 
      fill="#23A8C6"
    />
    {/* Dark teal spark star */}
    <path 
      d="M76,12 C76,22 71,27 61,27 C71,27 76,32 76,42 C76,32 81,27 91,27 C81,27 76,22 76,12 Z" 
      fill="#003E4A"
    />
  </svg>
);

export const FitIQWidget: React.FC<FitIQWidgetProps> = ({
  productBrand,
  productName,
  availableSizes,
  category = 'Shoes',
  onClose,
  onSelectSize,
}) => {
  const brandOptions = BRAND_OPTIONS_BY_CATEGORY[category] || BRAND_OPTIONS_BY_CATEGORY['T-Shirts'];
  const sizeOptions = SIZE_OPTIONS_BY_CATEGORY[category] || SIZE_OPTIONS_BY_CATEGORY['default'];

  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [selectedBrand, setSelectedBrand] = useState<string>(brandOptions[0]);
  const [selectedSize, setSelectedSize] = useState<string>(
    category === 'Shoes' ? 'UK 9' : category === 'Jeans' ? '32' : 'M'
  );
  
  // Sizing inputs
  const [footLength, setFootLength] = useState<string>('');
  const [footWidth, setFootWidth] = useState<string>('standard');
  const [fitPreference, setFitPreference] = useState<'slim' | 'regular' | 'oversized'>('regular');
  const [inseamLength, setInseamLength] = useState<string>('');

  const [showManualSizing, setShowManualSizing] = useState<boolean>(false);
  const [result, setResult] = useState<RecommendResult | null>(null);

  const purchaseContext = PAST_PURCHASES_CONTEXT[category] || PAST_PURCHASES_CONTEXT['Default'];

  // Parse the items in past purchases context to configure reference brand/size
  const parseItem = (itemStr: string) => {
    const brand = itemStr.split(' ')[0];
    let size = 'M';
    const sizeMatch = itemStr.match(/\((?:UK|Size)?\s*([^)]+)\)/);
    if (sizeMatch) {
      size = sizeMatch[1].trim();
    }
    return { brand, size, fullName: itemStr };
  };

  const handleQuickSizeSelect = (brand: string, size: string) => {
    setSelectedBrand(brand);
    setSelectedSize(size);
  };

  const handleSubmit = async () => {
    if (!selectedBrand || !selectedSize) return;
    setStep('loading');

    try {
      const input: RecommendInput = {
        currentBrand: selectedBrand,
        currentSize: selectedSize,
        productBrand,
        footLength: footLength ? parseFloat(footLength) : undefined,
        footWidth: footWidth || undefined,
        category,
        availableSizes,
        fitPreference: category !== 'Shoes' ? fitPreference : undefined,
        inseamLength: category === 'Jeans' && inseamLength ? parseFloat(inseamLength) : undefined,
      };
      const rec = await apiService.getRecommendation(input);
      setResult(rec);
      setStep('result');
    } catch (err) {
      setStep('form');
      console.error(err);
    }
  };

  const handleTryAgain = () => {
    setResult(null);
    setStep('form');
  };

  return (
    <>
      {/* Dimmed Background Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-[999] transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Rufus Side Drawer */}
      <div 
        className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-[#F2F2F2] z-[1000] shadow-2xl flex flex-col justify-between overflow-hidden animate-slide-in border-l border-gray-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Rufus Header */}
        <div className="bg-[#232F3E] text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center p-1.5 shadow-sm select-none">
              <RufusAvatarIcon className="w-full h-full" />
            </div>
            <div>
              <h3 className="text-sm font-bold leading-none">Rufus</h3>
              <span className="text-[10px] text-gray-300">Amazon Sizing Assistant</span>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Static Ask Rufus Brand Banner */}
        <div className="bg-white border-b border-[#D5D9D9] py-3.5 px-4 flex flex-col items-center justify-center space-y-1 select-none">
          <img src="/images/rufus-logo.png" alt="Ask Rufus" className="h-10 object-contain" />
          <p className="text-[10px] text-gray-500 text-center font-medium">
            Helping you find the right fit based on your purchase history and customer feedback.
          </p>
        </div>

        {/* Dynamic Panels */}
        {step === 'result' && result ? (
          <RecommendationResult
            result={result}
            onSelectSize={onSelectSize}
            onTryAgain={handleTryAgain}
            category={category}
          />
        ) : step === 'loading' ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white space-y-4 animate-fade-in">
            <div className="relative flex items-center justify-center">
              <div className="w-14 h-14 border-4 border-gray-200 border-t-[#007185] rounded-full animate-spin"></div>
              <Sparkles className="w-5 h-5 text-[#007185] absolute" />
            </div>
            <div className="text-center space-y-1">
              <p className="font-bold text-[#0F1111] text-sm">Checking fit details...</p>
              <p className="text-xs text-gray-500">Matching with reviews and purchase logs</p>
            </div>
          </div>
        ) : (
          /* Sizing Input Stage */
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              
              {/* Conversational Text */}
              <div className="bg-white border border-[#D5D9D9] rounded p-4 space-y-3 shadow-sm">
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-full bg-gray-100 flex-shrink-0 flex items-center justify-center select-none border border-gray-200">
                    <RufusAvatarIcon className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-xs text-gray-700 space-y-2 leading-relaxed">
                    <p className="font-semibold text-gray-800">{purchaseContext.prompt.replace("this model", productName)}</p>
                    <div className="bg-gray-50 border border-gray-200 rounded p-2.5 space-y-1 font-medium text-gray-600">
                      {purchaseContext.items.map((item, idx) => (
                        <p key={idx}>• {item}</p>
                      ))}
                    </div>
                    <p>{purchaseContext.recText}</p>
                  </div>
                </div>
              </div>

              {/* Conversational Quick Select Chips */}
              <div className="bg-white border border-[#D5D9D9] rounded p-4 space-y-3 shadow-sm">
                <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Confirm Your Reference Size</h4>
                
                <div className="flex flex-col gap-2">
                  {purchaseContext.items.map((item, idx) => {
                    const { brand, size, fullName } = parseItem(item);
                    const isSelected = selectedBrand === brand && selectedSize === size;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleQuickSizeSelect(brand, size)}
                        className={`text-left text-xs p-2.5 rounded border transition-all ${
                          isSelected
                            ? 'border-[#FF9900] bg-[#FFF8F7] font-bold text-[#111111]'
                            : 'border-[#D5D9D9] hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        🎯 Yes, {size} in {brand} fits me best (Reference: {fullName})
                      </button>
                    );
                  })}
                </div>

                {/* Dropdowns for alternative selections */}
                <div className="border-t border-gray-100 pt-3 mt-2 space-y-2">
                  <p className="text-[11px] text-gray-500">Or enter a different reference brand and size:</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] font-bold text-gray-400 block mb-1">BRAND</label>
                      <select
                        value={selectedBrand}
                        onChange={(e) => setSelectedBrand(e.target.value)}
                        className="w-full border border-[#D5D9D9] rounded px-2 py-1.5 text-xs text-[#0F1111] bg-white focus:outline-none focus:border-[#FF9900]"
                      >
                        {brandOptions.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[9px] font-bold text-gray-400 block mb-1">SIZE</label>
                      <select
                        value={selectedSize}
                        onChange={(e) => setSelectedSize(e.target.value)}
                        className="w-full border border-[#D5D9D9] rounded px-2 py-1.5 text-xs text-[#0F1111] bg-white focus:outline-none focus:border-[#FF9900]"
                      >
                        {sizeOptions.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Collapsible manual measurements */}
              <div className="bg-white border border-[#D5D9D9] rounded shadow-sm">
                <button
                  type="button"
                  onClick={() => setShowManualSizing(!showManualSizing)}
                  className="w-full text-left p-3.5 flex justify-between items-center text-xs font-bold text-gray-700 uppercase"
                >
                  <span>
                    {category === 'Shoes' 
                      ? 'Add foot measurements (Optional)' 
                      : category === 'Jeans' 
                        ? 'Add waist & inseam (Optional)' 
                        : 'Add chest & fit preference (Optional)'}
                  </span>
                  <span>{showManualSizing ? '▲' : '▼'}</span>
                </button>

                {showManualSizing && (
                  <div className="px-3.5 pb-4 space-y-3.5 border-t border-gray-100 pt-3 animate-fade-in">
                    {category === 'Shoes' && (
                      <>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                            <Footprints className="w-3.5 h-3.5 text-gray-400" />
                            Foot length in cm
                          </label>
                          <input
                            type="number"
                            value={footLength}
                            onChange={(e) => setFootLength(e.target.value)}
                            placeholder="e.g. 27.0"
                            className="w-full border border-[#D5D9D9] rounded px-2.5 py-1.5 text-xs text-[#0F1111] focus:outline-none focus:border-[#FF9900]"
                            min="20"
                            max="35"
                            step="0.1"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-700">Foot width profile</label>
                          <div className="grid grid-cols-3 gap-2">
                            {WIDTH_OPTIONS.map((opt) => (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() => setFootWidth(opt.value)}
                                className={`p-2 rounded text-xs border transition-all flex flex-col items-center gap-0.5 ${
                                  footWidth === opt.value
                                    ? 'border-[#FF9900] bg-[#FFF8F7] font-semibold text-[#0F1111]'
                                    : 'border-[#D5D9D9] hover:bg-gray-50 text-gray-500'
                                }`}
                              >
                                <span className="text-sm">{opt.icon}</span>
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    {category === 'Jeans' && (
                      <>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-700">Inseam length in inches (Optional)</label>
                          <input
                            type="number"
                            value={inseamLength}
                            onChange={(e) => setInseamLength(e.target.value)}
                            placeholder="e.g. 30, 32, 34"
                            className="w-full border border-[#D5D9D9] rounded px-2.5 py-1.5 text-xs text-[#0F1111] focus:outline-none focus:border-[#FF9900]"
                            min="24"
                            max="40"
                          />
                        </div>
                      </>
                    )}

                    {category !== 'Shoes' && category !== 'Jeans' && (
                      <>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-700">Fit Preference</label>
                          <div className="grid grid-cols-3 gap-2">
                            {(['slim', 'regular', 'oversized'] as const).map((pref) => (
                              <button
                                key={pref}
                                type="button"
                                onClick={() => setFitPreference(pref)}
                                className={`p-2.5 rounded text-xs border transition-all font-bold capitalize ${
                                  fitPreference === pref
                                    ? 'border-[#FF9900] bg-[#FFF8F7] text-[#0F1111]'
                                    : 'border-[#D5D9D9] hover:bg-gray-50 text-gray-500'
                                }`}
                              >
                                {pref} fit
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div className="bg-white border-t border-[#D5D9D9] p-3">
              <button
                onClick={handleSubmit}
                disabled={!selectedBrand || !selectedSize}
                className="w-full py-2.5 px-4 rounded text-sm font-bold flex items-center justify-center gap-1.5 shadow-sm amz-btn-buy text-[#111111]"
              >
                Get Sizing Recommendation
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
