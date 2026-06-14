import React, { useState, useEffect } from 'react';
import { SearchResult } from '../../types';
import { searchProducts, getSuggestions } from './mockSearchData';
import { SearchResultCard } from './SearchResultCard';

interface SearchResultsProps {
  greenCredits: number;
  initialQuery: string;
  onOpenLocale: (localeListingId?: string) => void;
  onBack: () => void;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  greenCredits,
  initialQuery,
  onOpenLocale,
  onBack,
}) => {
  const [inputValue, setInputValue] = useState<string>(initialQuery);
  const [query, setQuery] = useState<string>(initialQuery);
  const [ecoModeOn, setEcoModeOn] = useState<boolean>(false);
  const [results, setResults] = useState<SearchResult[]>(searchProducts(initialQuery));
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    setInputValue(initialQuery);
    setQuery(initialQuery);
    setResults(searchProducts(initialQuery));
  }, [initialQuery]);

  const handleSearch = () => {
    setQuery(inputValue);
    setResults(searchProducts(inputValue));
  };

  const displayResults = ecoModeOn
    ? [...results].sort((a, b) => (b.localeListingId ? 1 : 0) - (a.localeListingId ? 1 : 0))
    : results;

  return (
    <div className="bg-[#EAEDED] min-h-screen text-[#0F1111] antialiased select-text">
      {/* Top Navigation Bar */}
      <header className="bg-[#131921] text-white select-none">
        <div className="max-w-[1440px] mx-auto px-4 py-1.5 flex items-center justify-between gap-4">
          {/* Logo with smile */}
          <div className="flex items-center cursor-pointer select-none" onClick={onBack}>
            <div className="flex flex-col items-start leading-none cursor-pointer">
              <span style={{ fontFamily: 'Arial, sans-serif', fontSize: '22px', fontWeight: '400', color: '#FFFFFF', letterSpacing: '-0.5px', lineHeight: '1' }}>
                amazon
              </span>
              <svg width="68" height="10" viewBox="0 0 68 10" fill="none" style={{ marginTop: '-1px' }}>
                <path d="M2 5 Q20 12 34 7 Q48 2 66 8" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                <path d="M60 5 L66 8 L61 10" fill="#FF9900"/>
              </svg>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSearch();
                setShowSuggestions(false);
              }}
              className="flex w-full items-center bg-[#E3E6E6] rounded overflow-hidden focus-within:ring-2 focus-within:ring-[#FF9900] h-10"
            >
              <select className="bg-[#F3F3F3] text-gray-700 text-xs px-3.5 h-full border-r border-gray-300 outline-none cursor-pointer hover:bg-gray-200">
                <option>All Departments</option>
              </select>
              <input
                type="text"
                placeholder="Search Amazon.in"
                className="flex-1 px-3 h-full text-sm text-[#0F1111] outline-none bg-white font-normal"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setSuggestions(getSuggestions(e.target.value));
                  setShowSuggestions(true);
                }}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                onFocus={() => {
                  setSuggestions(getSuggestions(inputValue));
                  setShowSuggestions(true);
                }}
              />
              <button type="submit" className="bg-[#FEBD69] hover:bg-[#F3A847] px-6 h-full transition-colors flex items-center justify-center">
                <svg className="w-5 h-5 text-[#131921]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </button>
            </form>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border border-[#D5D9D9] rounded-b shadow-lg z-50">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onMouseDown={() => {
                      setInputValue(s);
                      setResults(searchProducts(s));
                      setQuery(s);
                      setShowSuggestions(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-[#0F1111] hover:bg-[#F7F8F8] flex items-center gap-2"
                  >
                    <span className="text-gray-400 text-xs">🔍</span>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Side Wallet Info */}
          <div className="flex items-center gap-3">
            <div className="bg-[#FCF5EE] border border-[#FF9900] text-[#B12704] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 select-none">
              <span>🌱</span>
              <span>{greenCredits} Credits</span>
            </div>
            <button
              onClick={onBack}
              className="text-white text-xs hover:underline cursor-pointer select-none font-bold"
            >
              Back to Store
            </button>
          </div>
        </div>

        {/* Secondary Nav Bar */}
        <div className="bg-[#232F3E] text-xs text-gray-100 py-1.5 px-4 font-semibold select-none border-t border-[#1a232f]">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="hover:text-white flex items-center gap-1 font-bold" onClick={onBack}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
                All
              </button>
              <span className="hover:underline cursor-pointer" onClick={onBack}>Sell</span>
              <span className="hover:underline cursor-pointer" onClick={onBack}>Best Sellers</span>
              <span className="hover:underline cursor-pointer" onClick={onBack}>Today's Deals</span>
              <span className="hover:underline cursor-pointer" onClick={onBack}>Mobiles</span>
              <span className="hover:underline cursor-pointer" onClick={onBack}>Electronics</span>
              <span className="hover:underline cursor-pointer" onClick={onBack}>Customer Service</span>
              <span className="hover:underline cursor-pointer" onClick={onBack}>New Releases</span>
              <button
                onClick={() => onOpenLocale()}
                className="text-white text-xs font-medium hover:text-[#FF9900] whitespace-nowrap transition-colors px-1 cursor-pointer"
              >
                Amazon Locale
              </button>
            </div>
            <div className="hidden lg:block text-xs font-bold text-[#FF9900] hover:underline cursor-pointer">
              Great Indian Festival Sale Live soon
            </div>
          </div>
        </div>
      </header>

      {/* Results Header Bar */}
      <div className="bg-white border-b border-[#D5D9D9] px-6 py-3 flex items-center justify-between">
        <div className="text-xs text-gray-600">
          1-{displayResults.length} of {displayResults.length} results for <span className="text-[#C7511F] font-bold">"{query}"</span>
        </div>

        {/* EcoMode Toggle Switch */}
        <div className="flex flex-col items-end gap-1 select-none">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600 font-medium">🌱 EcoMode</span>
            <button
              onClick={() => setEcoModeOn(prev => !prev)}
              className={`relative w-10 h-5 rounded-full transition-colors duration-300 eco-toggle-track shadow-inner ${
                ecoModeOn ? 'bg-[#00A651]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.25)] transition-transform duration-300 ${
                  ecoModeOn ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
          {ecoModeOn && (
            <span className="text-[10px] text-[#00A651] font-semibold animate-fade-in">
              Second-life products prioritised
            </span>
          )}
        </div>
      </div>

      {/* EcoMode Active Banner */}
      {ecoModeOn && (
        <div className="bg-[#F0FFF4] border-b border-[#00A651] px-6 py-2 flex items-center gap-2 animate-fade-in eco-mode-banner">
          <span className="text-[#00A651] text-xs font-semibold">🌱 EcoMode ON</span>
          <span className="text-xs text-gray-600">
            — Showing second-life products from Amazon Locale near you in Lucknow first. Same product, AI-certified, lower price.
          </span>
        </div>
      )}

      {/* Results Grid */}
      <main className="max-w-[1440px] mx-auto">
        {displayResults.length === 0 ? (
          <div className="p-12 text-center bg-white rounded border border-[#D5D9D9] m-6">
            <p className="text-base font-semibold">No results found for "{query}".</p>
            <p className="text-xs text-gray-500 mt-1">Try checking your spelling or use another search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
            {displayResults.map((result) => (
              <SearchResultCard
                key={result.productId}
                result={result}
                ecoModeOn={ecoModeOn}
                onOpenLocale={(listingId) => onOpenLocale(listingId)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
