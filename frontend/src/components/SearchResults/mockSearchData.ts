import { SearchResult } from '../../types';

export const MOCK_SEARCH_RESULTS: Record<string, SearchResult[]> = {
  'alexa echo dot': [
    {
      productId: 'sr-001',
      title: 'Echo Dot (5th Gen) Smart Speaker with Alexa — Charcoal',
      brand: 'Amazon',
      imageUrl: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop&q=60',
      mrp: 5499, amazonPrice: 4499, rating: 4.6, reviewCount: 128432, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-002',
      title: 'Echo Dot (4th Gen) Smart Speaker with Alexa — Twilight Blue',
      brand: 'Amazon',
      imageUrl: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop&q=60',
      mrp: 4499, amazonPrice: 3499, rating: 4.5, reviewCount: 94210, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-003',
      title: 'Echo Dot (5th Gen) with Clock — Glacier White',
      brand: 'Amazon',
      imageUrl: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop&q=60',
      mrp: 6999, amazonPrice: 5999, rating: 4.7, reviewCount: 43100, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-004',
      title: 'Echo Show 5 (3rd Gen) Smart Display with Alexa — Charcoal',
      brand: 'Amazon',
      imageUrl: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop&q=60',
      mrp: 9999, amazonPrice: 7999, rating: 4.4, reviewCount: 31200, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-004b',
      title: 'Echo Pop Smart Speaker with Alexa — Lavender Bloom',
      brand: 'Amazon',
      imageUrl: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop&q=60',
      mrp: 4499, amazonPrice: 3499, rating: 4.3, reviewCount: 18900, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-004c',
      title: 'Echo Studio High-Fidelity Smart Speaker with Alexa',
      brand: 'Amazon',
      imageUrl: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop&q=60',
      mrp: 22999, amazonPrice: 19999, rating: 4.7, reviewCount: 9800, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
  ],

  'running shoes': [
    {
      productId: 'sr-005',
      title: "Adidas Men's Ultraboost Light Running Shoes — Core Navy",
      brand: 'Adidas',
      imageUrl: '/images/adidas-ultraboost.png',
      mrp: 16999, amazonPrice: 13999, rating: 4.7, reviewCount: 8420, isPrime: true, category: 'Shoes',
      localeListingId: 'locale-001', localePrice: 5999, localeDistanceKm: 2.1, localeGrade: 'A+',
    },
    {
      productId: 'sr-006',
      title: 'Nike Air Max 270 Running Shoes — Triple Black',
      brand: 'Nike',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60',
      mrp: 10995, amazonPrice: 8995, rating: 4.5, reviewCount: 12300, isPrime: true, category: 'Shoes',
      localeListingId: 'locale-003', localePrice: 2999, localeDistanceKm: 1.4, localeGrade: 'B',
    },
    {
      productId: 'sr-007',
      title: 'Puma RS-X Reinvention Sneakers — White/Red',
      brand: 'Puma',
      imageUrl: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&auto=format&fit=crop&q=60',
      mrp: 8999, amazonPrice: 6999, rating: 4.3, reviewCount: 5640, isPrime: false, category: 'Shoes',
      localeListingId: 'locale-004', localePrice: 3299, localeDistanceKm: 5.2, localeGrade: 'A+',
    },
    {
      productId: 'sr-007b',
      title: 'New Balance Fresh Foam 1080v12 Running Shoes',
      brand: 'New Balance',
      imageUrl: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&auto=format&fit=crop&q=60',
      mrp: 14999, amazonPrice: 12499, rating: 4.6, reviewCount: 3210, isPrime: true, category: 'Shoes',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-007c',
      title: 'Skechers GO RUN Pulse — Lightweight Running Shoe',
      brand: 'Skechers',
      imageUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&auto=format&fit=crop&q=60',
      mrp: 5999, amazonPrice: 4499, rating: 4.2, reviewCount: 7800, isPrime: true, category: 'Shoes',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-007d',
      title: 'ASICS Gel-Nimbus 25 Premium Running Shoes',
      brand: 'ASICS',
      imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop&q=60',
      mrp: 17999, amazonPrice: 14999, rating: 4.8, reviewCount: 4120, isPrime: true, category: 'Shoes',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
  ],

  'books': [
    {
      productId: 'sr-008',
      title: 'Atomic Habits — James Clear',
      brand: 'Penguin Random House',
      imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop&q=60',
      mrp: 599, amazonPrice: 399, rating: 4.8, reviewCount: 220000, isPrime: true, category: 'Books',
      localeListingId: 'locale-005', localePrice: 199, localeDistanceKm: 0.8, localeGrade: 'A',
    },
    {
      productId: 'sr-009',
      title: 'The Psychology of Money — Morgan Housel',
      brand: 'Jaico Publishing',
      imageUrl: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=500&auto=format&fit=crop&q=60',
      mrp: 399, amazonPrice: 299, rating: 4.7, reviewCount: 98000, isPrime: true, category: 'Books',
      localeListingId: 'locale-006', localePrice: 179, localeDistanceKm: 1.1, localeGrade: 'A+',
    },
    {
      productId: 'sr-009b',
      title: 'Rich Dad Poor Dad — Robert Kiyosaki',
      brand: 'Manjul Publishing',
      imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&auto=format&fit=crop&q=60',
      mrp: 350, amazonPrice: 249, rating: 4.6, reviewCount: 310000, isPrime: true, category: 'Books',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-009c',
      title: 'Ikigai: The Japanese Secret to a Long and Happy Life',
      brand: 'Penguin Books',
      imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&auto=format&fit=crop&q=60',
      mrp: 299, amazonPrice: 199, rating: 4.5, reviewCount: 145000, isPrime: true, category: 'Books',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-009d',
      title: 'Zero to One — Peter Thiel',
      brand: 'Virgin Books',
      imageUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500&auto=format&fit=crop&q=60',
      mrp: 499, amazonPrice: 349, rating: 4.6, reviewCount: 76000, isPrime: true, category: 'Books',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
  ],

  'headphones': [
    {
      productId: 'sr-010',
      title: 'Sony WH-1000XM4 Wireless Noise Cancelling Headphones — Black',
      brand: 'Sony',
      imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&auto=format&fit=crop&q=60',
      mrp: 29990, amazonPrice: 24990, rating: 4.8, reviewCount: 89000, isPrime: true, category: 'Electronics',
      localeListingId: 'locale-007', localePrice: 14999, localeDistanceKm: 3.2, localeGrade: 'A+',
    },
    {
      productId: 'sr-010b',
      title: 'Bose QuietComfort 45 Bluetooth Wireless Headphones',
      brand: 'Bose',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
      mrp: 32000, amazonPrice: 26999, rating: 4.7, reviewCount: 43000, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-010c',
      title: 'JBL Tune 770NC Adaptive Noise Cancelling Headphones',
      brand: 'JBL',
      imageUrl: 'https://images.unsplash.com/photo-1577174881658-0f30ed549adc?w=500&auto=format&fit=crop&q=60',
      mrp: 9999, amazonPrice: 6999, rating: 4.4, reviewCount: 21000, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-010d',
      title: 'boAt Rockerz 550 Bluetooth Wireless Headphones',
      brand: 'boAt',
      imageUrl: 'https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=500&auto=format&fit=crop&q=60',
      mrp: 3990, amazonPrice: 1499, rating: 4.1, reviewCount: 134000, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
  ],

  'ipad': [
    {
      productId: 'sr-011',
      title: 'Apple iPad 9th Gen 64GB WiFi — Space Grey',
      brand: 'Apple',
      imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60',
      mrp: 34900, amazonPrice: 29900, rating: 4.7, reviewCount: 54000, isPrime: true, category: 'Electronics',
      localeListingId: 'locale-008', localePrice: 22999, localeDistanceKm: 4.1, localeGrade: 'A',
    },
    {
      productId: 'sr-011b',
      title: 'Apple iPad Air (5th Gen) M1 Chip 256GB WiFi — Starlight',
      brand: 'Apple',
      imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60',
      mrp: 74900, amazonPrice: 69900, rating: 4.8, reviewCount: 23000, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-011c',
      title: 'Samsung Galaxy Tab S8 256GB WiFi — Graphite',
      brand: 'Samsung',
      imageUrl: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&auto=format&fit=crop&q=60',
      mrp: 64999, amazonPrice: 54999, rating: 4.5, reviewCount: 18000, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
  ],

  'air fryer': [
    {
      productId: 'sr-012',
      title: 'Philips Air Fryer HD9200 4.1L Rapid Air Technology — Black',
      brand: 'Philips',
      imageUrl: 'https://images.unsplash.com/photo-1648482854628-c1e680e98c53?w=500&auto=format&fit=crop&q=60',
      mrp: 8995, amazonPrice: 6995, rating: 4.6, reviewCount: 34000, isPrime: true, category: 'Kitchen',
      localeListingId: 'locale-011', localePrice: 3999, localeDistanceKm: 3.5, localeGrade: 'A+',
    },
    {
      productId: 'sr-012b',
      title: 'Instant Vortex 4-in-1 Air Fryer 5.7L — Black',
      brand: 'Instant Pot',
      imageUrl: 'https://images.unsplash.com/photo-1648482854628-c1e680e98c53?w=500&auto=format&fit=crop&q=60',
      mrp: 9999, amazonPrice: 7999, rating: 4.5, reviewCount: 12000, isPrime: true, category: 'Kitchen',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-012c',
      title: 'Tefal Easy Fry Deluxe Digital Air Fryer 4.2L',
      brand: 'Tefal',
      imageUrl: 'https://images.unsplash.com/photo-1648482854628-c1e680e98c53?w=500&auto=format&fit=crop&q=60',
      mrp: 11999, amazonPrice: 9499, rating: 4.4, reviewCount: 8700, isPrime: false, category: 'Kitchen',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
  ],

  'jeans': [
    {
      productId: 'sr-013',
      title: "Levi's Men's 511 Slim Fit Denim Jeans — Dark Indigo Rinse",
      brand: "Levi's",
      imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop&q=60',
      mrp: 4599, amazonPrice: 3499, rating: 4.5, reviewCount: 28000, isPrime: true, category: 'Clothing',
      localeListingId: 'locale-010', localePrice: 1299, localeDistanceKm: 1.9, localeGrade: 'A',
    },
    {
      productId: 'sr-013b',
      title: "Wrangler Men's Regular Fit Jeans — Blue",
      brand: 'Wrangler',
      imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop&q=60',
      mrp: 2999, amazonPrice: 1999, rating: 4.2, reviewCount: 45000, isPrime: true, category: 'Clothing',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-013c',
      title: "Pepe Jeans Men's Slim Fit Stretch Jeans — Mid Blue",
      brand: 'Pepe Jeans',
      imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop&q=60',
      mrp: 3499, amazonPrice: 2499, rating: 4.3, reviewCount: 19000, isPrime: false, category: 'Clothing',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
  ],

  'fitbit': [
    {
      productId: 'sr-014',
      title: 'Fitbit Charge 5 Advanced Fitness Tracker — Lunar White/Soft Gold',
      brand: 'Fitbit',
      imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60',
      mrp: 11999, amazonPrice: 9999, rating: 4.5, reviewCount: 31000, isPrime: true, category: 'Electronics',
      localeListingId: 'locale-012', localePrice: 4499, localeDistanceKm: 0.6, localeGrade: 'A+',
    },
    {
      productId: 'sr-014b',
      title: 'Fitbit Versa 4 Fitness Smartwatch — Black/Graphite',
      brand: 'Fitbit',
      imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60',
      mrp: 19999, amazonPrice: 16999, rating: 4.4, reviewCount: 14000, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
    {
      productId: 'sr-014c',
      title: 'Garmin Forerunner 255 GPS Running Smartwatch',
      brand: 'Garmin',
      imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60',
      mrp: 34999, amazonPrice: 29999, rating: 4.7, reviewCount: 8900, isPrime: true, category: 'Electronics',
      localeListingId: undefined, localePrice: undefined, localeDistanceKm: undefined, localeGrade: undefined,
    },
  ],
};

// ── Search suggestions catalogue ──────────────────────────────────────────────

export const SEARCH_SUGGESTIONS: Record<string, string[]> = {
  'a': ['alexa echo dot', 'air fryer', 'asics running shoes', 'apple ipad'],
  'al': ['alexa echo dot', 'alexa echo show'],
  'ale': ['alexa echo dot', 'alexa echo show', 'alexa echo pop'],
  'alexa': ['alexa echo dot', 'alexa echo show', 'alexa echo pop', 'alexa echo studio'],
  'r': ['running shoes', 'rich dad poor dad'],
  'ru': ['running shoes'],
  'b': ['books', 'bose headphones', 'boat headphones'],
  'bo': ['books', 'bose headphones', 'boat headphones'],
  'h': ['headphones', 'hiking shoes'],
  'he': ['headphones'],
  'i': ['ipad', 'ikigai book'],
  'ip': ['ipad'],
  'j': ['jeans', 'jbl headphones'],
  'je': ['jeans'],
  'f': ['fitbit', 'fitbit versa', 'furniture'],
  'fi': ['fitbit', 'fitbit charge 5'],
  'ai': ['air fryer', 'aiwa headphones'],
  'air': ['air fryer'],
  's': ['sony headphones', 'samsung tablet', 'skechers shoes'],
  'so': ['sony headphones', 'sony wh-1000xm4'],
};

export const ALL_SUGGESTIONS = [
  'alexa echo dot',
  'running shoes',
  'books',
  'headphones',
  'ipad',
  'air fryer',
  'jeans',
  'fitbit',
  'sony headphones',
  'atomic habits',
  'psychology of money',
  'adidas ultraboost',
  'nike air max',
  'samsung tablet',
  'philips air fryer',
];

export const DEFAULT_QUERY = 'alexa echo dot';

export function searchProducts(query: string): SearchResult[] {
  const q = query.toLowerCase().trim();
  for (const key of Object.keys(MOCK_SEARCH_RESULTS)) {
    if (q.includes(key) || key.includes(q)) {
      return MOCK_SEARCH_RESULTS[key];
    }
  }
  return Object.values(MOCK_SEARCH_RESULTS).flat();
}

export function getSuggestions(input: string): string[] {
  if (!input || input.length < 1) return ALL_SUGGESTIONS.slice(0, 6);
  const q = input.toLowerCase().trim();
  // exact prefix map first
  if (SEARCH_SUGGESTIONS[q]) return SEARCH_SUGGESTIONS[q];
  // fallback — filter ALL_SUGGESTIONS by prefix match
  return ALL_SUGGESTIONS.filter(s => s.startsWith(q) || s.includes(q)).slice(0, 6);
}
