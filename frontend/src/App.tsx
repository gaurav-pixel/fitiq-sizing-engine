import React, { useState } from 'react';
import { AmazonProductPage } from './components/AmazonProductPage/AmazonProductPage';
import { MerchantDashboard } from './components/MerchantDashboard/MerchantDashboard';
import { ShoppingCart, BarChart3 } from 'lucide-react';

type View = 'product' | 'dashboard';

export const App: React.FC = () => {
  const [view, setView] = useState<View>('product');
  const [greenCredits, setGreenCredits] = useState<number>(0);

  const addGreenCredits = (amount: number) => {
    setGreenCredits((prev) => prev + amount);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* View Toggle — floating pill at bottom of screen to switch between views */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center bg-[#131921] border border-[#37475A] rounded-full p-1 shadow-2xl">
          <button
            onClick={() => setView('product')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all duration-300 ${
              view === 'product'
                ? 'bg-[#FF9900] text-[#131921] shadow-md font-extrabold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            Customer Product View
          </button>
          <button
            onClick={() => setView('dashboard')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all duration-300 ${
              view === 'dashboard'
                ? 'bg-[#007185] text-white shadow-md font-extrabold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Seller central view
          </button>
        </div>
      </div>

      {/* Pages */}
      {view === 'product' ? (
        <AmazonProductPage greenCredits={greenCredits} addGreenCredits={addGreenCredits} />
      ) : (
        <MerchantDashboard />
      )}
    </div>
  );
};

export default App;
