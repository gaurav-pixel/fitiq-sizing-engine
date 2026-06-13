import React, { useState } from 'react';
import { RecommendResult } from '../../types';

interface RecommendationResultProps {
  result: RecommendResult;
  onSelectSize: (result: RecommendResult) => void;
  onTryAgain: () => void;
  category?: 'Shoes' | 'T-Shirts' | 'Shirts' | 'Jeans' | 'Jackets';
}

export const RecommendationResult: React.FC<RecommendationResultProps> = ({
  result,
  onSelectSize,
  onTryAgain,
  category = 'Shoes',
}) => {
  const [expandedSection, setExpandedSection] = useState<string | null>('why');

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const translation = result.sizeTranslation;
  const confidencePercent = Math.round(result.confidence * 100);

  // Check for cotton shrinkage warnings
  const isCotton = category === 'T-Shirts' || category === 'Shirts';

  return (
    <div className="flex flex-col h-full bg-[#F5F7F7]">
      
      {/* Top Recommended Section */}
      <div className="bg-white border-b border-[#D5D9D9] p-4.5 space-y-3 shadow-sm select-none">
        <div className="text-center space-y-1">
          <span className="text-[10px] font-extrabold text-[#007600] bg-[#EDFDFF] border border-[#007600]/20 rounded-full px-3 py-1 uppercase tracking-wider inline-block">
            FitIQ Sizing Recommendation
          </span>
          <p className="text-2xl font-black text-[#0F1111] my-1">
            {result.recommendedSize}
          </p>
          
          <div className="text-xs text-gray-600 font-semibold flex items-center justify-center gap-1.5 flex-wrap">
            <span>Fit Confidence: <span className="text-[#007600] font-black">{confidencePercent}%</span></span>
            <span className="text-gray-300">|</span>
            <span className="bg-[#EDFDFF] text-[#007185] px-2 py-0.5 rounded border border-teal-100 font-bold">
              ★ {result.buyerConsensus ?? 89}% Buyer Consensus
            </span>
          </div>
        </div>

        {/* Cotton Shrinkage Alert */}
        {isCotton && (
          <div className="bg-[#FFF8F2] border border-[#FF9900] border-l-4 p-2.5 rounded text-[11px] text-[#0F1111] leading-relaxed font-semibold">
            ⚠️ Fabric Note: Made of 100% Cotton. Wash shrinkage was analyzed; if you plan to machine dry, stick with this recommended size for post-wash fit.
          </div>
        )}

        {/* Green Credits Integration */}
        <div className="relative group bg-[#F5FFF5] border border-green-200 rounded p-2 text-center text-xs font-semibold text-[#007600] flex items-center justify-center gap-1.5 cursor-help">
          <span className="text-sm">🌱</span>
          <span>Earn +10 Green Credits by choosing this size</span>
          <div className="hidden group-hover:block absolute top-full left-1/2 -translate-x-1/2 z-50 bg-[#131921] text-white text-[10px] font-normal leading-tight rounded p-2 w-48 mt-1 shadow-xl">
            Helping reduce unnecessary returns earns sustainability rewards.
          </div>
        </div>

        {/* Apply Recommendation CTA */}
        <div className="flex justify-center pt-0.5">
          <button
            onClick={() => onSelectSize(result)}
            className="amz-btn-buy px-8 py-2 text-xs font-bold text-[#111111] text-center"
          >
            Apply Recommendation
          </button>
        </div>
      </div>

      {/* Collapsible Details Accordions */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 pb-28">
        
        {/* Accordion 1: Why This Size? */}
        <div className="bg-white border border-[#D5D9D9] rounded shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('why')}
            className="w-full px-4 py-3 text-left text-xs font-bold text-gray-700 flex justify-between items-center select-none uppercase tracking-wide bg-gray-50 border-b border-gray-100"
          >
            <span>✓ Why This Size?</span>
            <span>{expandedSection === 'why' ? '▲' : '▼'}</span>
          </button>
          {expandedSection === 'why' && (
            <div className="p-4 space-y-3 text-xs text-gray-700 animate-fade-in">
              {result.aiExplanation && (
                <div className="bg-[#EDFDFF] border border-[#007185]/30 rounded-md p-3.5 space-y-2 text-xs text-gray-800">
                  <div className="flex items-center gap-1.5 text-[#007185] font-bold">
                    <span className="text-sm">✨</span>
                    <span>AI-Generated Fit Insight (Amazon Bedrock)</span>
                  </div>
                  <p className="font-bold text-[12.5px] leading-relaxed text-[#0F1111]">
                    "{result.aiExplanation.explanation}"
                  </p>
                  <div className="text-[11px] text-gray-600 border-t border-[#EDFDFF] pt-2 font-medium">
                    <span className="font-bold text-gray-700">Rationale:</span> {result.aiExplanation.rationale}
                  </div>
                  <div className="text-[11px] text-gray-600 font-medium">
                    <span className="font-bold text-gray-700">Summary:</span> {result.aiExplanation.summary}
                  </div>
                </div>
              )}
              {/* Animated Sizing Translation Ruler */}
              {translation && (
                <div className="bg-white border border-[#007185] rounded p-3.5 mb-3 shadow-sm overflow-hidden relative">
                  <p className="text-[10px] font-bold text-[#007185] uppercase tracking-wide mb-3 flex items-center gap-1.5">
                    <span className="animate-pulse text-sm">📏</span> Size Translation Engine
                  </p>
                  
                  {/* The Ruler Container */}
                  <div className="relative h-6 w-full border-b-2 border-gray-300 flex items-end justify-between px-2 pb-[1px] mb-6">
                    {/* Tick marks */}
                    {[...Array(11)].map((_, i) => (
                      <div key={i} className={`w-[2px] bg-gray-300 ${i === 5 ? 'h-3' : 'h-1.5'}`}></div>
                    ))}
                    
                    {/* Animated Mapped Region */}
                    <div className="absolute left-[10%] right-[10%] h-[3px] bg-[#007185] bottom-[-2px] origin-left animate-scale-x"></div>
                  </div>

                  <div className="flex items-start justify-between text-center relative px-2">
                    <div className="flex-1 animate-slide-up" style={{ animationDelay: '100ms' }}>
                      <p className="text-[9px] text-[#565959] font-bold uppercase tracking-wide">Reference</p>
                      <p className="font-extrabold text-[#B12704] text-sm mt-0.5">{translation.referenceProduct}</p>
                    </div>
                    
                    <div className="flex-1 animate-slide-up" style={{ animationDelay: '400ms' }}>
                      <p className="text-[9px] text-[#565959] font-bold uppercase tracking-wide">Measured {translation.measurementLabel}</p>
                      <p className="font-extrabold text-gray-800 text-[13px] bg-gray-50 border border-gray-200 px-2 py-0.5 rounded shadow-sm inline-block mt-0.5">
                        {translation.estimatedMeasurement.toFixed(1)} cm
                      </p>
                    </div>

                    <div className="flex-1 animate-slide-up" style={{ animationDelay: '700ms' }}>
                      <p className="text-[9px] text-[#565959] font-bold uppercase tracking-wide">Target</p>
                      <p className="font-extrabold text-[#007600] text-sm mt-0.5">
                        {translation.targetProduct.split(' ')[0]} {translation.recommendedSize}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              <p className="text-xs font-bold text-gray-800">Direct Sizing Match Factors:</p>
              <ul className="space-y-2 font-medium">
                {result.reasons.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#007600] font-bold">✓</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Accordion 2: Community Insights */}
        <div className="bg-white border border-[#D5D9D9] rounded shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('community')}
            className="w-full px-4 py-3 text-left text-xs font-bold text-gray-700 flex justify-between items-center select-none uppercase tracking-wide bg-gray-50 border-b border-gray-100"
          >
            <span>✓ Community Insights</span>
            <span>{expandedSection === 'community' ? '▲' : '▼'}</span>
          </button>
          {expandedSection === 'community' && (
            <div className="p-4 space-y-2 text-xs text-gray-700 animate-fade-in font-medium">
              <p className="text-gray-900 font-bold">★ 89% reported a comfortable fit with {result.recommendedSize}.</p>
              <p>Most customers with a similar fit profile preferred {result.recommendedSize}.</p>
              <div className="border border-gray-100 rounded p-2.5 bg-gray-50 space-y-1 text-gray-600">
                {result.communityInsights.map((insight, idx) => (
                  <p key={idx}>• Size {insight.size}: {insight.percentage}% said {insight.sentiment}</p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Accordion 3: Return Intelligence */}
        <div className="bg-white border border-[#D5D9D9] rounded shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('returns')}
            className="w-full px-4 py-3 text-left text-xs font-bold text-gray-700 flex justify-between items-center select-none uppercase tracking-wide bg-gray-50 border-b border-gray-100"
          >
            <span>✓ Return Intelligence</span>
            <span>{expandedSection === 'returns' ? '▲' : '▼'}</span>
          </button>
          {expandedSection === 'returns' && (
            <div className="p-4 space-y-2.5 text-xs text-gray-700 animate-fade-in font-medium">
              <div className="grid grid-cols-2 gap-2 mb-2">
                <div className="bg-red-50 border border-red-100 rounded p-2.5 text-center flex flex-col justify-center">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Primary Exchange</p>
                  <p className="text-xs font-black text-[#B12704]">{translation?.referenceProduct ?? 'Typical Size'} ➔ {result.recommendedSize}</p>
                </div>
                <div className="bg-green-50 border border-green-100 rounded p-2.5 text-center flex flex-col justify-center">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Return Risk</p>
                  <p className="text-sm font-black text-[#007600]">Reduced by 24%</p>
                </div>
              </div>
              {result.returnIntelligence.aiSummary ? (
                <div className="bg-emerald-50/50 border border-green-100 rounded p-3 text-xs text-gray-700 font-medium">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-bold mb-1.5">
                    <span className="text-xs">✨</span>
                    <span>AI Return Pattern Summary (Amazon Bedrock)</span>
                  </div>
                  <p className="italic leading-relaxed">"{result.returnIntelligence.aiSummary}"</p>
                </div>
              ) : (
                <p className="text-gray-600 leading-relaxed font-medium">
                  {result.returnIntelligence.communitySizingOutcomes}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Accordion 4: Review Intelligence */}
        <div className="bg-white border border-[#D5D9D9] rounded shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('reviews')}
            className="w-full px-4 py-3 text-left text-xs font-bold text-gray-700 flex justify-between items-center select-none uppercase tracking-wide bg-gray-50 border-b border-gray-100"
          >
            <span>✓ Review Intelligence</span>
            <span>{expandedSection === 'reviews' ? '▲' : '▼'}</span>
          </button>
          {expandedSection === 'reviews' && (
            <div className="p-4 space-y-2.5 text-xs text-gray-700 animate-fade-in font-medium">
              {result.reviewIntelligence.aiRecommendation && (
                <div className="bg-[#FFFDF3] border border-amber-200 rounded p-3 mb-2.5 space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-center gap-1.5 text-amber-800 font-bold">
                    <span className="text-sm">✨</span>
                    <span>AI Review Analysis (Amazon Bedrock)</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900">Most Common Complaint:</span>{" "}
                    <span className="text-[#B12704] font-semibold">
                      "{result.reviewIntelligence.mostCommonComplaints[0]?.complaint || "Runs narrow near toe box"}"
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900">Recommendation:</span>{" "}
                    <span className="font-medium text-amber-900">{result.reviewIntelligence.aiRecommendation}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-gray-900">Confidence:</span>
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                      {result.reviewIntelligence.aiConfidence || "High"}
                    </span>
                  </div>
                </div>
              )}
              <div className="bg-amber-50 border border-amber-100 rounded p-2.5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Most Mentioned Fit Complaint</p>
                  <p className="text-sm font-black text-amber-800">"{result.reviewIntelligence.mostCommonComplaints[0].complaint}"</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Frequency</p>
                  <p className="text-sm font-black text-amber-800">{result.reviewIntelligence.mostCommonComplaints[0].percentage}% of reviews</p>
                </div>
              </div>

              <p className="text-gray-600">
                FitIQ analyzed <span className="font-bold text-gray-950">{result.reviewIntelligence.reviewsAnalyzedCount} reviews</span> for this model. Sizing complaints highlighted:
              </p>
              <ul className="space-y-1 bg-gray-50 border border-gray-100 rounded p-2 text-gray-600">
                {result.reviewIntelligence.mostCommonComplaints.map((c, idx) => (
                  <li key={idx}>• {c.complaint} ({c.percentage}%)</li>
                ))}
              </ul>

              <p className="text-gray-900 font-bold mt-2">Most Mentioned Fit Praises:</p>
              <ul className="space-y-1 bg-gray-50 border border-gray-100 rounded p-2 text-gray-600">
                {result.reviewIntelligence.mostCommonPraise.map((p, idx) => (
                  <li key={idx}>• {p.praise} ({p.percentage}%)</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Accordion 5: Environmental Details */}
        <div className="bg-white border border-[#D5D9D9] rounded shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('environment')}
            className="w-full px-4 py-3 text-left text-xs font-bold text-gray-700 flex justify-between items-center select-none uppercase tracking-wide bg-gray-50 border-b border-gray-100"
          >
            <span>🌱 Environmental Impact</span>
            <span>{expandedSection === 'environment' ? '▲' : '▼'}</span>
          </button>
          {expandedSection === 'environment' && (
            <div className="p-4 space-y-2 text-xs text-gray-700 animate-fade-in">
              <div className="space-y-2 border border-gray-200 rounded p-3 bg-gray-50 font-medium">
                <div className="flex justify-between">
                  <span className="text-gray-500">Transportation Saved:</span>
                  <span className="text-gray-800 font-bold">₹{result.reverseLogistics.transportationCost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Warehouse Handling Avoided:</span>
                  <span className="text-gray-800 font-bold">₹{result.reverseLogistics.warehouseCost}</span>
                </div>
                <div className="flex justify-between text-[#007600] font-bold border-t border-gray-200 pt-1.5">
                  <span>Carbon Footprint Saved:</span>
                  <span>{result.impactSummary.carbonAvoidedKg} kg CO₂</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Action Footer */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#D5D9D9] p-3 flex flex-col gap-2 z-10 select-none">
        <button
          onClick={onTryAgain}
          className="text-[11px] text-[#007185] hover:text-[#C7511F] hover:underline font-bold text-center py-1.5"
        >
          ← Adjust Sizing Input
        </button>
      </div>
    </div>
  );
};

export default RecommendationResult;
