import React, { useState, useEffect } from 'react';
import { AmazonProductPage } from './components/AmazonProductPage/AmazonProductPage';
import { AmazonLocale } from './components/AmazonLocale/AmazonLocale';
import { SearchResults } from './components/SearchResults/SearchResults';

type View = 'product' | 'search' | 'locale';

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

  const spendGreenCredits = (amount: number) => {
    setGreenCredits((prev) => Math.max(0, prev - amount));
  };

  const [targetLocaleListingId, setTargetLocaleListingId] = useState<string | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState<string>('alexa echo dot');

  return (
    <div className="min-h-screen bg-white">
      {/* Pages */}
      {view === 'product' && (
        <AmazonProductPage
          greenCredits={greenCredits}
          addGreenCredits={addGreenCredits}
          onOpenLocale={() => setView('locale')}
          onOpenSearch={(query) => {
            if (query) setSearchQuery(query);
            setView('search');
          }}
        />
      )}
      {view === 'search' && (
        <SearchResults
          greenCredits={greenCredits}
          initialQuery={searchQuery}
          onOpenLocale={(listingId) => {
            setTargetLocaleListingId(listingId);
            setView('locale');
          }}
          onBack={() => setView('product')}
        />
      )}
      {view === 'locale' && (
        <AmazonLocale
          greenCredits={greenCredits}
          addGreenCredits={addGreenCredits}
          spendGreenCredits={spendGreenCredits}
          onBack={() => {
            setTargetLocaleListingId(undefined);
            setView('product');
          }}
          targetListingId={targetLocaleListingId}
        />
      )}
    </div>
  );
};

export default App;
