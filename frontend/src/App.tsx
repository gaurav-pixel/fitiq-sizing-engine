import React, { useState, useEffect } from 'react';
import { AmazonProductPage } from './components/AmazonProductPage/AmazonProductPage';
import { AmazonLocale } from './components/AmazonLocale/AmazonLocale';

type View = 'product' | 'locale';

export const App: React.FC = () => {
  const [view, setView] = useState<View>(() => {
    const saved = localStorage.getItem('fitiq_view');
    return (saved as View) || 'product';
  });
  const [greenCredits, setGreenCredits] = useState<number>(() => {
    const saved = localStorage.getItem('fitiq_credits');
    return saved ? parseInt(saved, 10) : 50;
  });

  useEffect(() => {
    localStorage.setItem('fitiq_view', view);
  }, [view]);

  useEffect(() => {
    localStorage.setItem('fitiq_credits', greenCredits.toString());
  }, [greenCredits]);

  const addGreenCredits = (amount: number) => {
    setGreenCredits((prev) => prev + amount);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Pages */}
      {view === 'product' && (
        <AmazonProductPage
          greenCredits={greenCredits}
          addGreenCredits={addGreenCredits}
          onOpenLocale={() => setView('locale')}
        />
      )}
      {view === 'locale' && (
        <AmazonLocale
          greenCredits={greenCredits}
          addGreenCredits={addGreenCredits}
          onBack={() => setView('product')}
        />
      )}
    </div>
  );
};

export default App;
