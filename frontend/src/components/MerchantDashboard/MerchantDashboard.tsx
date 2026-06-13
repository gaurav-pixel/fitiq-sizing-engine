import React, { useState, useEffect } from 'react';
import {
  TrendingDown,
  ArrowUpRight,
  TrendingUp,
  Users,
  AlertTriangle,
  RefreshCcw,
  Calendar,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';
import { apiService } from '../../services/api';
import { MerchantMetrics } from '../../types';

export const MerchantDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<MerchantMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchMetrics = async () => {
    setLoading(true);
    try {
      const data = await apiService.getMerchantMetrics();
      setMetrics(data);
    } catch (err) {
      console.error('Failed to load merchant metrics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  if (loading || !metrics) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-[#007185] rounded-full animate-spin"></div>
          <p className="text-gray-500 text-sm">Loading Amazon Seller Metrics...</p>
        </div>
      </div>
    );
  }

  const maxBarValue = Math.max(...metrics.mostReturnedSizes.map((s) => s.percentage));

  return (
    <div className="min-h-screen bg-gray-50 text-[#0F1111] antialiased">
      {/* Amazon Seller Central Style Header */}
      <header className="bg-[#232F3E] text-white select-none">
        <div className="max-w-[1440px] mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#FF9900] text-[#131921] p-1.5 rounded font-black text-sm">
              a
            </div>
            <div>
              <h1 className="font-bold text-base leading-tight tracking-wide flex items-center gap-1.5">
                <span>amazon seller central</span>
                <span className="text-xs bg-[#007185] text-white px-2 py-0.5 rounded uppercase font-bold text-[9px] tracking-widest">
                  FitIQ Enabled
                </span>
              </h1>
              <p className="text-[10px] text-gray-300">Sizing Intelligence & Return Analytics Console</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-300">Adidas India Store</span>
            <button
              onClick={fetchMetrics}
              className="p-1.5 bg-[#37475A] border border-[#565959] hover:bg-slate-700 rounded text-gray-200 hover:text-white transition-all"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-[1440px] mx-auto px-6 py-6 space-y-6">
        
        {/* Sizing Impact Summary Row */}
        <div className="bg-white border border-[#D5D9D9] rounded p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#007600]" />
              <h2 className="font-bold text-base text-gray-800">Return Rate Impact Summary</h2>
            </div>
            <span className="text-xs text-gray-500 font-medium">Last 30 Days</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Before */}
            <div className="bg-red-50 border border-red-200 rounded p-4 text-center">
              <p className="text-xs uppercase font-bold text-[#B12704] tracking-wider mb-1">Standard Return Rate (Before FitIQ)</p>
              <p className="text-4xl font-extrabold text-[#B12704]">{metrics.beforeReturnRate}%</p>
              <p className="text-[11px] text-gray-500 mt-1">High customer size-dissatisfaction returns</p>
            </div>

            {/* Impact arrow block */}
            <div className="text-center space-y-1.5 py-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#EDFDFF] border border-[#007600]">
                <TrendingDown className="w-6 h-6 text-[#007600]" />
              </div>
              <p className="text-sm font-extrabold text-[#007600]">
                -{metrics.returnReduction.toFixed(1)}% Return Reduction
              </p>
              <p className="text-[10px] text-gray-500">16 percentage points drop in return rate</p>
            </div>

            {/* After */}
            <div className="bg-[#EDFDFF] border border-[#BEE3E8] rounded p-4 text-center">
              <p className="text-xs uppercase font-bold text-[#007600] tracking-wider mb-1">FitIQ Guided Return Rate (After FitIQ)</p>
              <p className="text-4xl font-extrabold text-[#007600]">{metrics.afterReturnRate}%</p>
              <p className="text-[11px] text-gray-500 mt-1">Optimized sizing recommendations</p>
            </div>
          </div>
        </div>

        {/* Business Impact Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          
          {/* Revenue Saved */}
          <div className="seller-card space-y-2">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Revenue Saved</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-gray-800">₹4.3Cr</span>
            </div>
            <p className="text-[10px] text-[#007600] font-semibold flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> Prevented refund leakages
            </p>
          </div>

          {/* Units Saved */}
          <div className="seller-card space-y-2">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Prevented Returns</p>
            <p className="text-2xl font-black text-gray-800">125,000 units</p>
            <p className="text-[10px] text-[#007600] font-semibold flex items-center gap-0.5">
              <CheckCircle className="w-3.5 h-3.5" /> Retained order volume
            </p>
          </div>

          {/* Logistics Cost Reduction */}
          <div className="seller-card space-y-2">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Reverse Logistics Saved</p>
            <p className="text-2xl font-black text-gray-800">42% savings</p>
            <p className="text-[10px] text-[#007600] font-semibold flex items-center gap-0.5">
              <TrendingDown className="w-3.5 h-3.5" /> Lower shipping & restocking
            </p>
          </div>

          {/* Checkout Conversion */}
          <div className="seller-card space-y-2">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Conversion Rate Lift</p>
            <p className="text-2xl font-black text-gray-800">+18% confidence</p>
            <p className="text-[10px] text-[#007600] font-semibold flex items-center gap-0.5">
              <ArrowUpRight className="w-3.5 h-3.5" /> Buyer sizing trust boost
            </p>
          </div>

          {/* Customer Satisfaction */}
          <div className="seller-card space-y-2">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Satisfaction / CSAT</p>
            <p className="text-2xl font-black text-gray-800">+{metrics.customerSatisfactionImprovement}% NPS</p>
            <p className="text-[10px] text-[#007600] font-semibold flex items-center gap-0.5">
              <ArrowUpRight className="w-3.5 h-3.5" /> Fewer sizing complaints
            </p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Most Returned Sizes */}
          <div className="bg-white border border-[#D5D9D9] rounded p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <AlertTriangle className="w-4.5 h-4.5 text-[#FFA41C]" />
              <h3 className="font-bold text-sm text-gray-800">Sizing Hotspots (Most Returned Sizes)</h3>
            </div>
            <div className="space-y-4 pt-1">
              {metrics.mostReturnedSizes.map((item) => (
                <div key={item.size} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-gray-700">
                    <span>Size {item.size}</span>
                    <span className="text-gray-500">
                      {item.returnCount.toLocaleString()} returns ·{' '}
                      <span className="text-[#B12704] font-bold">{item.percentage}%</span>
                    </span>
                  </div>
                  <div className="rating-bar-track">
                    <div
                      className="rating-bar-fill bg-[#B12704]"
                      style={{ width: `${(item.percentage / maxBarValue) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Return Rate Trend */}
          <div className="bg-white border border-[#D5D9D9] rounded p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <Calendar className="w-4.5 h-4.5 text-[#007185]" />
              <h3 className="font-bold text-sm text-gray-800">Weekly Return Trend since FitIQ Integration</h3>
            </div>
            
            <div className="flex items-end gap-2 h-44 px-2 select-none pt-4">
              {metrics.weeklyTrend.map((w, idx) => {
                const maxRate = metrics.weeklyTrend[0].returnRate;
                const heightPct = (w.returnRate / maxRate) * 100;
                const isUnderLimit = w.returnRate <= 15;
                return (
                  <div key={w.week} className="flex-1 flex flex-col items-center gap-1 group">
                    <span className="text-[9px] font-bold text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      {w.returnRate}%
                    </span>
                    <div className="w-full bg-gray-100 rounded-t overflow-hidden relative" style={{ height: `${heightPct * 1.2}px` }}>
                      <div 
                        className={`absolute bottom-0 left-0 right-0 top-0 transition-colors ${
                          isUnderLimit ? 'bg-[#007600]' : 'bg-[#007185]'
                        }`}
                      ></div>
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium">W{idx + 1}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-4 text-[10px] text-gray-500 pt-2 select-none">
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 bg-[#007185] rounded-sm"></div>
                <span>Integrating/Calibrating FitIQ</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 bg-[#007600] rounded-sm"></div>
                <span>At Sizing Target (≤ 15%)</span>
              </div>
            </div>
          </div>
        </div>
        {/* Top Problem Products Table */}
        <div className="bg-white border border-[#D5D9D9] rounded p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Users className="w-4.5 h-4.5 text-[#B12704]" />
            <h3 className="font-bold text-sm text-gray-800">Catalog Sizing Feedback (Problem Products)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-600 font-bold border-b border-[#D5D9D9]">
                  <th className="py-2.5 px-3">Product Name</th>
                  <th className="py-2.5 px-3">Historical Return Rate</th>
                  <th className="py-2.5 px-3">Prevented Returns</th>
                  <th className="py-2.5 px-3">Primary Size Issue</th>
                  <th className="py-2.5 px-3">FitIQ Calibration Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {metrics.topProblemProducts.map((prod, idx) => {
                  const severity = prod.returnRate > 28 ? 'Critical Alert' : 'Warning';
                  return (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="py-3 px-3 font-semibold text-[#007185]">{prod.name}</td>
                      <td className="py-3 px-3 font-bold text-[#B12704]">{prod.returnRate}%</td>
                      <td className="py-3 px-3 text-gray-700">{prod.totalReturns} preventing</td>
                      <td className="py-3 px-3 text-gray-600 font-medium">{prod.commonReason}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          severity === 'Critical Alert' 
                            ? 'bg-[#FFF8F7] border border-red-300 text-[#B12704]' 
                            : 'bg-[#FFF8F2] border border-amber-300 text-[#C7511F]'
                        }`}>
                          {severity}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer info banner */}
        <div className="bg-[#F7FAFA] border border-[#D5D9D9] p-3 text-center text-xs text-[#565959] rounded">
          © Amazon India Seller Central • Powered by FitIQ Sizing Intelligence Hub Integration
        </div>

      </main>
    </div>
  );
};
export default MerchantDashboard;
