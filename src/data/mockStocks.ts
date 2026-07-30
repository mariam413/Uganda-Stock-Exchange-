import { Stock, Timeframe } from '../types';

// Helper to generate realistic price history for a given base price and volatility
function generateHistory(basePrice: number, volatility: number) {
  const now = new Date();
  
  const generatePoints = (count: number, intervalMinutes: number, trend: number) => {
    const points = [];
    let current = basePrice * (1 - trend * 0.05);
    for (let i = count; i >= 0; i--) {
      const time = new Date(now.getTime() - i * intervalMinutes * 60 * 1000);
      const randomChange = (Math.random() - 0.48) * volatility * basePrice;
      current = Math.max(basePrice * 0.5, current + randomChange);
      
      let timeLabel = '';
      if (intervalMinutes <= 5) {
        timeLabel = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else if (intervalMinutes <= 60) {
        timeLabel = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else if (intervalMinutes <= 1440) {
        timeLabel = time.toLocaleDateString([], { weekday: 'short', hour: '2-digit' });
      } else {
        timeLabel = time.toLocaleDateString([], { month: 'short', day: 'numeric' });
      }

      points.push({
        timestamp: timeLabel,
        price: Number(current.toFixed(2)),
      });
    }
    // Make sure latest point matches current basePrice closely
    points[points.length - 1].price = basePrice;
    return points;
  };

  return {
    '1H': generatePoints(12, 5, 0.005),
    '24H': generatePoints(24, 60, 0.02),
    '1W': generatePoints(28, 360, 0.04),
    '1M': generatePoints(30, 1440, 0.08),
    '1Y': generatePoints(52, 10080, 0.15),
    'ALL': generatePoints(60, 20160, 0.30),
  } as Record<Timeframe, { timestamp: string; price: number }[]>;
}

export const INITIAL_STOCKS: Stock[] = [
  {
    id: 'mtnu',
    symbol: 'MTNU',
    name: 'MTN Uganda Ltd',
    sector: 'Telecommunications',
    price: 170.00,
    previousClose: 167.50,
    change24h: 2.50,
    changePercent24h: 1.49,
    high24h: 172.00,
    low24h: 166.00,
    volume24h: 1250000,
    marketCapUGX: '3.81 Trillion',
    description: 'MTN Uganda is the leading telecommunications network provider in Uganda, providing mobile voice, data, digital, and Fintech services (MTN MoMo) to millions of Ugandans.',
    logoBg: 'bg-yellow-400 text-black',
    logoText: 'MTN',
    isPopular: true,
    history: generateHistory(170.00, 0.008),
  },
  {
    id: 'airtel',
    symbol: 'AIRTEL UGANDA',
    name: 'Airtel Uganda Limited',
    sector: 'Telecommunications',
    price: 90.00,
    previousClose: 88.50,
    change24h: 1.50,
    changePercent24h: 1.69,
    high24h: 91.50,
    low24h: 88.00,
    volume24h: 2100000,
    marketCapUGX: '3.60 Trillion',
    description: 'Airtel Uganda is a major cellular network company offering high-speed 4G/5G mobile internet, voice, and mobile money services across Uganda.',
    logoBg: 'bg-red-600 text-white',
    logoText: 'airtel',
    isPopular: true,
    history: generateHistory(90.00, 0.01),
  },
  {
    id: 'sbu',
    symbol: 'SBU',
    name: 'Stanbic Bank Uganda Ltd',
    sector: 'Banking & Finance',
    price: 42.00,
    previousClose: 41.20,
    change24h: 0.80,
    changePercent24h: 1.94,
    high24h: 42.50,
    low24h: 40.80,
    volume24h: 3400000,
    marketCapUGX: '2.15 Trillion',
    description: 'Stanbic Bank Uganda is the largest commercial bank in Uganda by assets, market capitalization, and deposit base, operating under Standard Bank Group.',
    logoBg: 'bg-blue-700 text-white',
    logoText: 'SBU',
    isPopular: true,
    history: generateHistory(42.00, 0.009),
  },
  {
    id: 'bobu',
    symbol: 'BOBU',
    name: 'Bank of Baroda Uganda Ltd',
    sector: 'Banking & Finance',
    price: 15.50,
    previousClose: 15.00,
    change24h: 0.50,
    changePercent24h: 3.33,
    high24h: 16.00,
    low24h: 14.80,
    volume24h: 890000,
    marketCapUGX: '387.5 Billion',
    description: 'Bank of Baroda Uganda is a commercial bank offering corporate, retail, and treasury services across Uganda, listed on the Uganda Securities Exchange.',
    logoBg: 'bg-orange-500 text-white',
    logoText: 'BOB',
    isPopular: false,
    history: generateHistory(15.50, 0.012),
  },
  {
    id: 'dfcu',
    symbol: 'DFCU',
    name: 'DFCU Ltd',
    sector: 'Banking & Finance',
    price: 220.00,
    previousClose: 225.00,
    change24h: -5.00,
    changePercent24h: -2.22,
    high24h: 226.00,
    low24h: 218.00,
    volume24h: 450000,
    marketCapUGX: '164.3 Billion',
    description: 'DFCU Limited is a prominent financial holding company in Uganda providing commercial banking, mortgage financing, and development finance solutions.',
    logoBg: 'bg-emerald-700 text-white',
    logoText: 'DFCU',
    isPopular: true,
    history: generateHistory(220.00, 0.015),
  },
  {
    id: 'batu',
    symbol: 'BATU',
    name: 'British American Tobacco Uganda',
    sector: 'Consumer Goods',
    price: 15000.00,
    previousClose: 15000.00,
    change24h: 0.00,
    changePercent24h: 0.00,
    high24h: 15000.00,
    low24h: 15000.00,
    volume24h: 12000,
    marketCapUGX: '736.2 Billion',
    description: 'British American Tobacco Uganda is a leading consumer goods company engaged in the processing and distribution of high quality tobacco products.',
    logoBg: 'bg-slate-800 text-amber-400',
    logoText: 'BAT',
    isPopular: false,
    history: generateHistory(15000.00, 0.003),
  },
  {
    id: 'nic',
    symbol: 'NIC',
    name: 'National Insurance Corporation',
    sector: 'Insurance',
    price: 5.50,
    previousClose: 5.60,
    change24h: -0.10,
    changePercent24h: -1.79,
    high24h: 5.80,
    low24h: 5.40,
    volume24h: 1500000,
    marketCapUGX: '16.8 Billion',
    description: 'National Insurance Corporation is a premier provider of non-life and life insurance services and pension schemes across Uganda.',
    logoBg: 'bg-teal-600 text-white',
    logoText: 'NIC',
    isPopular: false,
    history: generateHistory(5.50, 0.018),
  },
  {
    id: 'ucl',
    symbol: 'UCL',
    name: 'Uganda Clays Ltd',
    sector: 'Manufacturing & Construction',
    price: 14.00,
    previousClose: 13.80,
    change24h: 0.20,
    changePercent24h: 1.45,
    high24h: 14.50,
    low24h: 13.50,
    volume24h: 620000,
    marketCapUGX: '12.6 Billion',
    description: 'Uganda Clays Limited manufactures and distributes premium baked clay building products including roofing tiles, walling blocks, and floor tiles.',
    logoBg: 'bg-amber-800 text-amber-100',
    logoText: 'UCL',
    isPopular: false,
    history: generateHistory(14.00, 0.014),
  },
  {
    id: 'qcil',
    symbol: 'QCIL',
    name: 'Quality Chemical Industries Ltd',
    sector: 'Healthcare & Pharma',
    price: 65.00,
    previousClose: 64.00,
    change24h: 1.00,
    changePercent24h: 1.56,
    high24h: 66.00,
    low24h: 63.50,
    volume24h: 310000,
    marketCapUGX: '237.2 Billion',
    description: 'Cipla Quality Chemical Industries Limited is a pharmaceutical manufacturing facility producing high quality anti-malarial and antiretroviral medicines in East Africa.',
    logoBg: 'bg-cyan-700 text-white',
    logoText: 'QCIL',
    isPopular: false,
    history: generateHistory(65.00, 0.01),
  },
  {
    id: 'umeme',
    symbol: 'UMEME',
    name: 'Umeme Ltd',
    sector: 'Utilities & Power',
    price: 400.00,
    previousClose: 395.00,
    change24h: 5.00,
    changePercent24h: 1.27,
    high24h: 405.00,
    low24h: 392.00,
    volume24h: 980000,
    marketCapUGX: '649.5 Billion',
    description: 'Umeme Limited is Uganda’s main electricity distribution company distributing power to industrial, commercial, and domestic customers nationwide.',
    logoBg: 'bg-indigo-600 text-white',
    logoText: 'UMEME',
    isPopular: true,
    history: generateHistory(400.00, 0.009),
  }
];
