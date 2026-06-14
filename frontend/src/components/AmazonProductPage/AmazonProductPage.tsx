import React, { useState } from 'react';
import { Star, MapPin, ShieldCheck, RotateCcw, ChevronRight } from 'lucide-react';
import { Product, RecommendResult } from '../../types';
import { FitIQWidget } from '../FitIQWidget/FitIQWidget';

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'adidas-ultraboost-001',
    title: "Adidas Men's Ultraboost Light Running Shoes — Lightweight Responsive Cushioning, Primeknit+ Upper, Continental™ Rubber Outsole",
    brand: 'Adidas',
    price: 11999,
    originalPrice: 16999,
    rating: 4.3,
    reviewCount: 2847,
    imageUrl: '/images/adidas-ultraboost.png',
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'UK 12'],
    category: 'Shoes',
    color: 'Core Navy / Cloud White / Pulse Blue',
    inStock: true,
    deliveryDate: 'Tuesday, 17 June',
    seller: 'Adidas Official Store',
    fabric: 'Primeknit+ Adaptive Mesh',
  },
  {
    id: 'nike-dri-fit-tshirt-002',
    title: "Nike Men's Dri-FIT Cotton Training T-Shirt — Moisture-Wicking Performance Fit, Crew Neck Short Sleeve Tee",
    brand: 'Nike',
    price: 1999,
    originalPrice: 2999,
    rating: 4.5,
    reviewCount: 1420,
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=60',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'T-Shirts',
    color: 'Charcoal Black / Dri-Fit Blend',
    inStock: true,
    deliveryDate: 'Wednesday, 18 June',
    seller: 'Nike India Store',
    fabric: '100% Cotton',
  },
  {
    id: 'zara-dress-shirt-003',
    title: "Zara Men's Premium Cotton Dress Shirt — Slim Fit Oxford Collar Long Sleeve Button Down Shirt",
    brand: 'Zara',
    price: 3499,
    originalPrice: 4999,
    rating: 4.1,
    reviewCount: 928,
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format&fit=crop&q=60',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'Shirts',
    color: 'Pure White Oxford',
    inStock: true,
    deliveryDate: 'Thursday, 19 June',
    seller: 'Zara Official Retailer',
    fabric: '100% Cotton',
  },
  {
    id: 'levis-slim-fit-jeans-004',
    title: "Levi's Men's 511 Slim Fit Denim Jeans — Classic 5-Pocket Layout, Stretch Cotton Denim Pants",
    brand: "Levi's",
    price: 4599,
    originalPrice: 5999,
    rating: 4.4,
    reviewCount: 3950,
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop&q=60',
    sizes: ['28', '30', '32', '34', '36', '38'],
    category: 'Jeans',
    color: 'Dark Indigo Rinse',
    inStock: true,
    deliveryDate: 'Friday, 20 June',
    seller: 'Levi Strauss India',
    fabric: '98% Denim Cotton, 2% Elastane',
  },
  {
    id: 'zara-leather-jacket-005',
    title: "Zara Men's Eco-Leather Biker Jacket — Cruelty-Free Faux Leather Moto Outerwear with Zipper Accents",
    brand: 'Zara',
    price: 8999,
    originalPrice: 12999,
    rating: 4.6,
    reviewCount: 681,
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=60',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'Jackets',
    color: 'Midnight Black Eco-Leather',
    inStock: true,
    deliveryDate: 'Saturday, 21 June',
    seller: 'Zara Official Retailer',
    fabric: 'Cruelty-Free Eco-Leather',
    hasDropWarning: true,
  }
];

interface AmazonProductPageProps {
  greenCredits: number;
  addGreenCredits: (amount: number) => void;
  onOpenLocale?: () => void;
  onOpenSearch?: (query?: string) => void;
  onOpenGrading?: () => void;
}

export const AmazonProductPage: React.FC<AmazonProductPageProps> = ({
  greenCredits,
  addGreenCredits,
  onOpenLocale,
  onOpenSearch,
  onOpenGrading,
}) => {
  const [activeProductIndex, setActiveProductIndex] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<string>('UK 9');
  const [showFitIQ, setShowFitIQ] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendResult | null>(null);
  const [addedToCart, setAddedToCart] = useState(false);
  const [warningBannerVisible, setWarningBannerVisible] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const product = MOCK_PRODUCTS[activeProductIndex];
  
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleProductSwitch = (index: number) => {
    setActiveProductIndex(index);
    const newProduct = MOCK_PRODUCTS[index];
    let defaultSize = 'M';
    if (newProduct.category === 'Shoes') {
      defaultSize = 'UK 9';
    } else if (newProduct.category === 'Jeans') {
      defaultSize = '32';
    }
    setSelectedSize(defaultSize);
    setRecommendation(null);
    setAddedToCart(false);
    setWarningBannerVisible(true);
  };

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
    setAddedToCart(false);
  };

  const handleFitIQResult = (result: RecommendResult) => {
    setRecommendation(result);
    setSelectedSize(result.recommendedSize);
    setShowFitIQ(false);
    
    // Only show interstitial if FitIQ changed the size and reduced return probability
    if (result.comparisonView.customerSelectedSize !== result.recommendedSize) {
      setShowInterstitial(true);
      // Auto-hide after 7 seconds
      setTimeout(() => setShowInterstitial(false), 7000);
    }
    setAddedToCart(false);
    // Add green credits
    addGreenCredits(10);
    triggerToast(`🌱 FitIQ recommendation applied! +10 Green Credits added to your wallet (Total: ${greenCredits + 10} Credits).`);
  };

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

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

  const recommendedSize = recommendation?.recommendedSize || null;

  const getFitPercentageForSize = (size: string, category: string) => {
    if (category === 'Shoes') {
      const map: Record<string, string> = {
        'UK 6': '15%', 'UK 6.5': '20%', 'UK 7': '28%', 'UK 7.5': '35%', 'UK 8': '45%',
        'UK 8.5': '55%', 'UK 9': '68%', 'UK 9.5': '78%', 'UK 10': '89%', 'UK 10.5': '80%',
        'UK 11': '72%', 'UK 12': '50%'
      };
      return map[size] || '65%';
    } else if (category === 'Jeans') {
      const map: Record<string, string> = {
        '28': '22%', '30': '45%', '32': '78%', '34': '85%', '36': '60%', '38': '30%'
      };
      return map[size] || '70%';
    } else {
      const map: Record<string, string> = {
        'XS': '18%', 'S': '42%', 'M': '82%', 'L': '88%', 'XL': '55%', 'XXL': '25%'
      };
      return map[size] || '75%';
    }
  };

  return (
    <div className="bg-white min-h-screen text-[#0F1111] antialiased select-text">
      {/* 1. Header Navigation Bar - Authentic Amazon India Navbar */}
      <header className="bg-[#131921] text-white select-none">
        <div className="max-w-[1440px] mx-auto px-4 py-1.5 flex items-center justify-between gap-4">
          
          {/* Logo with smile (live CDN URL) */}
          <div className="flex items-center cursor-pointer select-none">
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

          {/* Delivery Location pin */}
          <div className="hidden md:flex items-center gap-1.5 pl-3 hover:ring-1 hover:ring-white py-1.5 px-2 rounded cursor-pointer leading-tight">
            <MapPin className="w-4.5 h-4.5 text-white mt-1.5" />
            <div>
              <span className="text-[11px] text-gray-300 block font-normal">Deliver to Cedrixx</span>
              <span className="text-[13px] font-bold block">Lucknow 226001</span>
            </div>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onOpenSearch?.(searchInput);
            }}
            className="flex-1 flex items-center bg-[#E3E6E6] rounded overflow-hidden focus-within:ring-2 focus-within:ring-[#FF9900] h-10"
          >
            <select className="bg-[#F3F3F3] text-gray-700 text-xs px-3.5 h-full border-r border-gray-300 outline-none cursor-pointer hover:bg-gray-200">
              <option>All Departments</option>
              <option>{product.category}</option>
            </select>
            <input
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') onOpenSearch?.(searchInput); }}
              placeholder="Search Amazon.in"
              className="flex-1 px-3 h-full text-sm text-[#0F1111] outline-none bg-white font-normal"
            />
            <button
              type="button"
              onClick={() => onOpenSearch?.(searchInput)}
              className="bg-[#FEBD69] hover:bg-[#F3A847] px-6 h-full transition-colors flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-[#131921]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>
          </form>
          {/* Flag & Account & lists */}
          <div className="flex items-center gap-5 text-xs font-bold">
            {/* Flag / language selector */}
            <div className="hidden md:flex items-center gap-1 hover:ring-1 hover:ring-white py-2 px-2 rounded cursor-pointer select-none">
              <span className="text-sm">🇮🇳</span>
              <span className="text-xs text-white">EN</span>
              <span className="text-[8px] text-gray-300">▼</span>
            </div>

            <div className="hover:ring-1 hover:ring-white py-1.5 px-2 rounded cursor-pointer leading-tight">
              <span className="text-[11px] text-gray-300 font-normal block">Hello, Cedrixx</span>
              <span className="block text-[13px] flex items-center gap-0.5">Account & Lists <span className="text-[8px] text-gray-400">▼</span></span>
            </div>
            
            <div className="hover:ring-1 hover:ring-white py-1.5 px-2 rounded cursor-pointer leading-tight">
              <span className="text-[11px] text-gray-300 font-normal block">Returns</span>
              <span className="block text-[13px]">& Orders</span>
            </div>

            <div className="flex items-center hover:ring-1 hover:ring-white py-2 px-2 rounded cursor-pointer relative">
              <div className="relative flex items-end">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/>
                </svg>
                <span className="absolute -top-1 left-3 bg-[#131921] text-[#FF9900] rounded-full text-xs w-4 h-4 flex items-center justify-center font-bold">
                  {addedToCart ? 1 : 0}
                </span>
              </div>
              <span className="text-sm font-extrabold mt-2 pl-1">Cart</span>
            </div>
          </div>
        </div>

        {/* Sub Nav Bar */}
        <div className="bg-[#232F3E] text-xs text-gray-100 py-1.5 px-4 font-semibold select-none border-t border-[#1a232f]">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="hover:text-white flex items-center gap-1 font-bold">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
                All
              </button>
              <span className="hover:underline cursor-pointer">Sell</span>
              <span className="hover:underline cursor-pointer">Best Sellers</span>
              <span className="hover:underline cursor-pointer">Today's Deals</span>
              <span className="hover:underline cursor-pointer">Mobiles</span>
              <span className="hover:underline cursor-pointer">Electronics</span>
              <span className="hover:underline cursor-pointer">Customer Service</span>
              <span className="hover:underline cursor-pointer">New Releases</span>
              <button
                onClick={() => onOpenLocale?.()}
                className="text-white text-xs font-medium hover:text-[#FF9900] whitespace-nowrap transition-colors px-1"
              >
                Amazon Locale
              </button>
              <span className="text-gray-500">|</span>
              <button
                onClick={() => onOpenGrading?.()}
                className="text-white text-xs font-medium hover:text-[#FF9900] whitespace-nowrap transition-colors px-1"
              >
                Return Grader
              </button>
            </div>
            <div className="hidden lg:block text-xs font-bold text-[#FF9900] hover:underline cursor-pointer">
              Great Indian Festival Sale Live soon
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumbs */}
      <div className="max-w-[1440px] mx-auto px-4 py-2 text-xs text-[#007185] select-none border-b border-gray-100 flex items-center flex-wrap gap-1 font-medium">
        <span className="hover:underline hover:text-[#C7511F] cursor-pointer">{product.category === 'Shoes' ? 'Shoes & Handbags' : 'Apparel & Fashion'}</span>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span className="hover:underline hover:text-[#C7511F] cursor-pointer">Men's Wear</span>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span className="hover:underline hover:text-[#C7511F] cursor-pointer">{product.category}</span>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span className="text-gray-500 font-normal">{product.brand}</span>
      </div>

      {/* Compact Product Switcher Carousel */}
      <div className="bg-[#F7F7F7] border-b border-gray-200 select-none py-1.5">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-none">
            {MOCK_PRODUCTS.map((prod, idx) => {
              const isActive = idx === activeProductIndex;
              return (
                <div
                  key={prod.id}
                  onClick={() => handleProductSwitch(idx)}
                  className={`flex-shrink-0 w-48 h-[36px] bg-white rounded border flex items-center gap-2 px-2 cursor-pointer transition-all ${
                    isActive 
                      ? 'border-[#E77600] ring-[0.5px] ring-[#E77600] bg-[#FCF5EE]' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <img src={prod.imageUrl} alt="" className="w-6 h-6 object-contain flex-shrink-0 bg-white" />
                  <div className="min-w-0 flex-1 leading-tight">
                    <p className="text-[9px] font-bold text-gray-800 truncate">{prod.title}</p>
                    <div className="flex items-center gap-1 mt-0.5 text-[8px]">
                      <span className="text-[#B12704] font-bold">₹{prod.price.toLocaleString('en-IN')}</span>
                      <span className="text-gray-400">|</span>
                      <span className="text-gray-500 truncate font-semibold uppercase">{prod.category}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pre-purchase Warning Banner for Zara Jacket */}
      {product.hasDropWarning && warningBannerVisible && (
        <div className="max-w-[1440px] mx-auto px-4 mt-3">
          <div className="bg-[#FFF8F2] border border-[#FF9900] border-l-4 p-4 rounded flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm animate-fade-in">
            <div className="flex items-center gap-2">
              <span className="text-lg">⚠️</span>
              <p className="text-xs text-[#0F1111] font-bold">
                A new colorway of this jacket drops next week — want to be notified instead?
              </p>
            </div>
            <div className="flex gap-2.5 flex-shrink-0">
              <button
                onClick={() => {
                  addGreenCredits(5);
                  triggerToast("🔔 We'll notify you when the new colorway drops. +5 Green Credits for being sustainability-conscious!");
                  setWarningBannerVisible(false);
                }}
                className="bg-[#FFA41C] hover:bg-[#F3A847] border border-[#a88734] px-4 py-1.5 rounded text-[11px] font-black text-[#111111] transition-all cursor-pointer shadow-sm"
              >
                Remind Me
              </button>
              <button
                onClick={() => setWarningBannerVisible(false)}
                className="bg-white hover:bg-gray-100 border border-[#D5D9D9] px-4 py-1.5 rounded text-[11px] font-black text-gray-700 transition-all cursor-pointer shadow-sm"
              >
                Continue anyway
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3-Column PDP Layout */}
      <main className="max-w-[1440px] mx-auto px-4 py-4 select-text">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* COLUMN 1: Image Gallery (Left: Vertical Thumbnails, Right: Main Image) */}
          <div className="lg:col-span-5 grid grid-cols-12 gap-3 self-start">
            {/* Vertical Thumbnails */}
            <div className="col-span-2 flex flex-col gap-2 select-none">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`w-12 h-12 border rounded bg-white flex items-center justify-center cursor-pointer ${
                    i === 1 ? 'border-[#E77600] ring-1 ring-[#E77600] shadow-sm' : 'border-[#D5D9D9] hover:border-[#E77600]'
                  }`}
                >
                  <img src={product.imageUrl} alt="" className="max-w-[85%] max-h-[85%] object-contain" />
                </div>
              ))}
            </div>
            
            {/* Main Image */}
            <div className="col-span-10 border border-[#D5D9D9] rounded p-4 bg-white flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="max-h-[320px] object-contain hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <p className="col-span-12 text-center text-xs text-gray-400 select-none mt-1">Roll over image to zoom in</p>
          </div>

          {/* COLUMN 2: Product Sizing, Details & FitIQ (Center Details Column) */}
          <div className="lg:col-span-4 space-y-3.5">
            
            {/* Title & Brand */}
            <div>
              {/* Amazon's Choice badge */}
              <div className="flex items-center gap-1.5 mb-2 select-none">
                <span className="bg-[#232F3E] text-white text-[10px] px-2 py-0.5 font-bold tracking-tight rounded-sm">
                  Amazon's Choice
                </span>
                <span className="text-xs text-gray-500 font-medium">
                  for "{product.brand.toLowerCase()} {product.category.toLowerCase()}"
                </span>
              </div>
              <h1 className="text-[20px] font-normal leading-snug text-[#0F1111] font-sans">
                {product.title}
              </h1>
              <p className="text-xs mt-1 text-[#007185] font-semibold">
                <span className="text-[#565959]">Brand:</span>{' '}
                <span className="hover:underline hover:text-[#C7511F] cursor-pointer">{product.brand} Store</span>
              </p>
            </div>

            {/* Ratings Section */}
            <div className="flex items-center gap-1.5 flex-wrap text-xs select-none">
              <span className="font-bold text-gray-800">{product.rating}</span>
              <div className="flex items-center">{renderStars(product.rating)}</div>
              <span className="text-[#007185] hover:underline hover:text-[#C7511F] cursor-pointer font-semibold">
                {product.reviewCount.toLocaleString()} global ratings
              </span>
            </div>

            <hr className="border-[#E3E6E6]" />

            {/* Price Section */}
            <div className="space-y-1 select-none">
              <div className="flex items-baseline gap-2">
                <span className="text-[#CC0C39] text-2xl font-light">-{discount}%</span>
                <span className="text-2xl font-semibold text-[#0F1111]">
                  <span className="text-xs font-normal align-super mr-0.5">₹</span>
                  {product.price.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                M.R.P.: <span className="line-through">₹{product.originalPrice?.toLocaleString('en-IN')}</span>
              </p>
              {product.fabric && (
                <p className="text-xs text-gray-600 font-semibold bg-gray-100 px-2 py-1 rounded w-fit mt-1">
                  🧶 Fabric: {product.fabric}
                </p>
              )}
              <p className="text-[11px] text-gray-500">Inclusive of all taxes</p>
            </div>

            <hr className="border-[#E3E6E6]" />

            {/* Sizing Section with FitIQ Integration */}
            <div className="space-y-3.5">
              <div className="flex justify-between items-center text-xs select-none">
                <div>
                  <span className="text-[#565959]">Size: </span>
                  <span className="font-bold text-gray-800">{selectedSize}</span>
                </div>
                <span className="text-[#007185] hover:underline hover:text-[#C7511F] cursor-pointer font-bold">Size Chart</span>
              </div>

              {/* Native Sizing Grid with FitIQ badges */}
              <div className="grid grid-cols-4 gap-2.5">
                {product.sizes.map((size) => {
                  const isRecommended = recommendedSize === size;
                  const isSelected = selectedSize === size;
                  return (
                    <div key={size} className="flex flex-col items-center">
                      <button
                        onClick={() => handleSizeSelect(size)}
                        className={`amz-size-chip w-full ${
                          isSelected ? 'selected' : ''
                        } ${isRecommended ? 'fitiq-recommended' : ''}`}
                      >
                        {size}
                      </button>
                      <span className="text-[10px] text-[#565959] mt-0.5 select-none font-medium">
                        {getFitPercentageForSize(size, product.category)} fit
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* FitIQ Integration Box */}
              {!recommendation ? (
                <div 
                  onClick={() => setShowFitIQ(true)}
                  className="bg-white border border-[#D5D9D9] hover:bg-[#F7FAFA] rounded p-3.5 cursor-pointer transition-colors flex items-center justify-between shadow-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="text-base text-[#007185] mt-0.5">📏</span>
                    <div className="space-y-0.5 text-xs">
                      <p className="font-bold text-[#007185]">Find My Perfect Size with FitIQ</p>
                      <p className="text-gray-500 font-medium">Factoring your apparel profile, fits, and brand charts.</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#007185] flex-shrink-0" />
                </div>
              ) : (
                /* Sizing Intelligence Comparison View */
                <div className="bg-[#EDFDFF] border border-[#007185] rounded p-3.5 space-y-2.5 animate-fade-in text-xs shadow-sm">
                  <div className="flex items-center gap-1.5 text-[#007600] font-bold">
                    <ShieldCheck className="w-4.5 h-4.5 text-[#007600] flex-shrink-0" />
                    <span>FitIQ Sizing Intelligence Applied</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-200 py-2 my-1">
                    <div>
                      <p className="text-[10px] text-gray-500 font-medium">Your Initial Selection</p>
                      <p className="font-bold text-[#B12704] text-sm">{recommendation.comparisonView?.customerSelectedSize || selectedSize}</p>
                      <p className="text-[10px] text-gray-500 font-medium">
                        Return odds:{' '}
                        <span className="font-bold text-[#B12704]">{recommendation.comparisonView?.predictedReturnProbabilitySelected || 35}%</span>
                      </p>
                    </div>
                    <div className="border-l border-gray-200 pl-4">
                      <p className="text-[10px] text-gray-500 font-medium">FitIQ Recommended</p>
                      <p className="font-bold text-[#007600] text-sm">{recommendation.recommendedSize} (✓ Applied)</p>
                      <p className="text-[10px] text-gray-500 font-medium">
                        Return odds:{' '}
                        <span className="font-bold text-[#007600]">{recommendation.comparisonView?.predictedReturnProbabilityRecommended || 8}%</span>
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-700 leading-relaxed font-normal bg-white/50 p-2 rounded border border-[#007185]/10">
                    {recommendation.comparisonView?.differenceDescription || recommendation.reasons[0]}
                  </p>

                  <div className="flex justify-between items-center pt-1.5 border-t border-gray-100 select-none text-[10px]">
                    <span className="text-[#007600] font-bold flex items-center gap-1">
                      🛡️ Fit Guarantee & 🌱 +10 Green Credits Earned
                    </span>
                    <button
                      onClick={() => setShowFitIQ(true)}
                      className="text-[#007185] hover:text-[#C7511F] hover:underline font-bold"
                    >
                      Update Sizing Profiles →
                    </button>
                  </div>
                </div>
              )}

              {/* FitIQ Guarantee Trust Badge */}
              <div className="flex items-start gap-2 text-xs text-[#565959] bg-[#F7FAFA] border border-[#D5D9D9] p-2.5 rounded select-none">
                <span className="text-base leading-none">🛡️</span>
                <div className="leading-tight">
                  <span className="font-bold text-gray-800">FitIQ Fit Guarantee:</span>{' '}
                  Free sizing exchanges and expedited returns on this order if recommended size does not fit.
                </div>
              </div>
            </div>

            <hr className="border-[#E3E6E6]" />

            {/* Offers section */}
            <div className="space-y-2 select-none">
              <h4 className="text-xs font-bold uppercase text-gray-500">Available Offers</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="border border-[#D5D9D9] rounded p-2.5 space-y-1 bg-white">
                  <p className="font-bold text-gray-800">Bank Offer</p>
                  <p className="text-[11px] text-gray-600 leading-tight">Upto ₹1,250 discount on Credit Cards</p>
                </div>
                <div className="border border-[#D5D9D9] rounded p-2.5 space-y-1 bg-white">
                  <p className="font-bold text-gray-800">Partner Offers</p>
                  <p className="text-[11px] text-gray-600 leading-tight">Get GST invoice & save up to 28%</p>
                </div>
              </div>
            </div>

            <hr className="border-[#E3E6E6]" />

            {/* Product description bullets */}
            <div className="space-y-2 text-xs leading-relaxed">
              <h3 className="font-bold text-sm text-gray-800">About this item</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700 pl-1">
                {product.category === 'Shoes' && (
                  <>
                    <li>BOOST Midsole: Offers lightweight, highly responsive energy conversion</li>
                    <li>Primeknit+ Adaptive upper: Tailors dynamically to your unique instep contour</li>
                    <li>LEP system: Integrates midfoot torsion control to stabilize heel pivots</li>
                    <li>Outsole: Continental™ Rubber provides outstanding grip on wet and dry lanes</li>
                  </>
                )}
                {product.category === 'T-Shirts' && (
                  <>
                    <li>Dri-FIT Technology: Moves sweat away from your skin for quicker evaporation</li>
                    <li>Double-knit mesh fabric has a smooth, flat face and a textured back</li>
                    <li>Standard fit for a relaxed, easy feel that fits all body types</li>
                    <li>Reinforced shoulder seams for long-lasting durability</li>
                  </>
                )}
                {product.category === 'Shirts' && (
                  <>
                    <li>Oxford Weave: Durable button-down styling made from premium long-staple cotton yarns</li>
                    <li>Slim fit: Designed to sit close to the body for a clean silhouette</li>
                    <li>Spread collar with sewn-in collar stays to keep it looking sharp all day</li>
                    <li>Easy-iron fabric treatment prevents creasing during normal wear</li>
                  </>
                )}
                {product.category === 'Jeans' && (
                  <>
                    <li>Slim through seat and thigh, with a classic slim leg opening</li>
                    <li>Made with Levi's Flex: Advanced stretch technology engineered for maximum comfort</li>
                    <li>Classic 5-pocket styling and leather patch at back waist</li>
                    <li>Sustainable wash process: Uses 96% less water than standard finishing</li>
                  </>
                )}
                {product.category === 'Jackets' && (
                  <>
                    <li>Eco-Leather: Crafted from premium, cruelty-free synthetic polyurethane leather</li>
                    <li>Asymmetric zipper closure with classic biker-jacket lapels and silver-tone hardware</li>
                    <li>Functional zipper pockets at chest and waist with interior slip pocket</li>
                    <li>Fully lined interior provides wind resistance and soft-touch comfort</li>
                  </>
                )}
                <li>Sustainable: Engineered with sustainable/ethical production compound standards</li>
              </ul>
            </div>
          </div>

          {/* COLUMN 3: Buy Box & Checkout (Right Column) */}
          <div className="lg:col-span-3 select-none">
            <div className="border border-[#D5D9D9] rounded p-4 bg-white space-y-4 shadow-sm">
              
              {/* Box Price */}
              <div>
                <p className="text-2xl font-normal text-[#B12704]">
                  <span className="text-xs font-normal align-super mr-0.5">₹</span>
                  {product.price.toLocaleString('en-IN')}
                </p>
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                  <span>Delivery to:</span>
                  <span className="font-bold text-gray-700 flex items-center gap-0.5 hover:underline cursor-pointer">
                    <MapPin className="w-3.5 h-3.5" /> Lucknow 226001
                  </span>
                </div>
              </div>

              {/* Delivery and stock status */}
              <div className="space-y-1.5 text-xs leading-relaxed">
                <p>
                  <span className="font-bold">FREE delivery</span> by <span className="font-bold text-gray-800">{product.deliveryDate}</span> on orders over ₹499.
                </p>
                <p className="text-sm font-bold text-[#007600]">In stock</p>
                <p className="text-gray-500">Ships from <span className="text-gray-800 font-semibold">Amazon</span></p>
              </div>

              {/* Applied Sizing Badge in Checkout Box */}
              <div className="bg-[#F7FAFA] border border-[#D5D9D9] rounded p-2.5 text-xs text-gray-700 flex items-center justify-between">
                <div>
                  <span className="text-gray-500 block text-[10px]">Sizing Selection</span>
                  <span className="font-bold text-[#0F1111]">{selectedSize}</span>
                </div>
                {recommendedSize === selectedSize ? (
                  <div className="text-right flex flex-col items-end gap-0.5">
                    <span className="bg-[#EDFDFF] border border-[#007600] text-[#007600] px-2.5 py-0.5 rounded text-[9px] font-black uppercase tracking-tight">
                      ✓ FitIQ Guided
                    </span>
                    <span className="text-[9px] font-black text-[#007600] flex items-center gap-0.5 leading-none mt-1">
                      🌱 +10 Green Credits Earned!
                    </span>
                    <span className="text-[9px] text-[#007600] font-extrabold mt-0.5">
                      Wallet: {greenCredits} Credits
                    </span>
                  </div>
                ) : null}
              </div>

              {/* Checkout CTA actions */}
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={handleAddToCart}
                  className="amz-btn-cart w-full py-2.5 text-xs font-semibold text-[#111111]"
                >
                  {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
                </button>
                <button className="amz-btn-buy w-full py-2.5 text-xs font-bold text-[#111111]">
                  Buy Now
                </button>
              </div>

              {/* Secure transaction, replacement policies */}
              <div className="space-y-2 text-[11px] text-[#565959] border-t border-gray-100 pt-3">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gray-400" />
                  <span>Secure transaction</span>
                </div>
                <div className="flex items-start gap-1.5 leading-tight">
                  <RotateCcw className="w-4 h-4 text-gray-400 mt-0.5" />
                  <span className="text-[#007185] hover:underline cursor-pointer">
                    10 days Replacement Policy
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* FitIQ Interstitial Overlay */}
      {showInterstitial && recommendation && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pointer-events-none bg-black/20 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white border-2 border-[#007600] rounded-xl shadow-2xl p-6 max-w-md w-full animate-slide-up pointer-events-auto">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#EDFDFF] rounded-full flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-7 h-7 text-[#007600]" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-[#0F1111] leading-tight">FitIQ Prevented a Return!</h3>
                  <p className="text-xs font-bold text-[#007185] tracking-wide mt-0.5">✓ Size Updated Successfully</p>
                </div>
              </div>
              <button onClick={() => setShowInterstitial(false)} className="text-gray-400 hover:text-gray-600 shrink-0 mt-1">✕</button>
            </div>
            
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600 font-medium">Original Return Risk:</span>
                <span className="font-black text-[#B12704] line-through text-base">{recommendation.comparisonView.predictedReturnProbabilitySelected}%</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-gray-200 pb-3">
                <span className="text-gray-600 font-medium">New Return Risk:</span>
                <span className="font-black text-[#007600] text-xl">{recommendation.comparisonView.predictedReturnProbabilityRecommended}%</span>
              </div>
              
              <div className="pt-1">
                <p className="text-[11px] text-gray-500 uppercase font-bold tracking-wider mb-2">Logistics Impact Saved</p>
                <div className="flex justify-between text-xs font-medium text-gray-800">
                  <span>Amazon Fulfillment Savings:</span>
                  <span className="font-bold text-[#007600]">₹{recommendation.impactSummary.amazonSavingsPerOrder}</span>
                </div>
                <div className="flex justify-between text-xs font-medium text-gray-800 mt-1.5">
                  <span>Carbon Emissions Avoided:</span>
                  <span className="font-bold text-[#007600]">{recommendation.impactSummary.carbonAvoidedKg} kg CO₂</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 bg-[#EDFDFF] border border-[#007600] rounded-lg p-3 text-center">
              <p className="text-xs font-bold text-[#007600]">🌱 +10 Green Credits added to your Locale Wallet</p>
            </div>
          </div>
        </div>
      )}

      {/* Slide-over FitIQ Assistant (Rufus Widget Drawer) */}
      {showFitIQ && (
        <FitIQWidget
          productBrand={product.brand}
          productName={product.title.split(' — ')[0].split(' - ')[0]}
          availableSizes={product.sizes}
          category={product.category as any}
          onClose={() => setShowFitIQ(false)}
          onSelectSize={handleFitIQResult}
        />
      )}

      {/* Virtual Try-On Modal Overlay */}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 right-6 z-[10000] bg-[#0F1111] text-white border border-emerald-500 px-4 py-3 rounded-lg shadow-2xl flex items-center gap-2 max-w-sm animate-fade-in border-l-4">
          <span className="text-emerald-500 font-extrabold">🌱</span>
          <p className="text-xs font-semibold leading-snug">{toast}</p>
        </div>
      )}
    </div>
  );
};

export default AmazonProductPage;
