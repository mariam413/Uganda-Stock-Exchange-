export type Timeframe = '1H' | '24H' | '1W' | '1M' | '1Y' | 'ALL';

export type MobileMoneyProvider = 'MTN' | 'AIRTEL';

export type TransactionType = 'BUY' | 'SELL' | 'DEPOSIT' | 'WITHDRAW';

export interface PricePoint {
  timestamp: string;
  price: number;
}

export interface Stock {
  id: string;
  symbol: string; // e.g. MTNU, AIRTEL, SBU
  name: string; // e.g. MTN Uganda Ltd
  sector: string; // e.g. Telecommunications, Banking
  price: number; // in UGX
  previousClose: number;
  change24h: number; // in UGX
  changePercent24h: number; // e.g. +1.49%
  high24h: number;
  low24h: number;
  volume24h: number;
  marketCapUGX: string;
  description: string;
  logoBg: string; // Brand color or gradient for logo
  logoText: string;
  isPopular?: boolean;
  history: Record<Timeframe, PricePoint[]>;
}

export interface Holding {
  stockId: string;
  symbol: string;
  shares: number;
  averagePricePaid: number; // in UGX per share
  totalInvested: number; // shares * averagePricePaid
}

export interface Transaction {
  id: string;
  type: TransactionType;
  symbol?: string;
  companyName?: string;
  shares?: number;
  pricePerShare?: number;
  amountUGX: number;
  provider?: MobileMoneyProvider;
  phoneNumber?: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  timestamp: Date;
  referenceCode: string;
}

export interface UserWallet {
  cashBalanceUGX: number;
  mtnPhoneNumber: string;
  airtelPhoneNumber: string;
}

export interface PortfolioSummary {
  totalHoldingsValue: number;
  totalInvested: number;
  totalGainedUGX: number;
  unrealizedPnLPercent: number;
  totalPortfolioValue: number; // cash + stock value
}

// ---------------- Goal-Based Investing Types ----------------
export type GoalCategory = 'LAND_HOUSING' | 'EDUCATION' | 'EMERGENCY' | 'RETIREMENT' | 'CUSTOM';

export interface AssignedGoalHolding {
  symbol: string;
  sharesAllocated: number;
}

export interface InvestmentGoal {
  id: string;
  title: string;
  category: GoalCategory;
  targetAmountUGX: number;
  currentCashAllocatedUGX: number;
  targetDate: string; // ISO date format YYYY-MM-DD
  monthlyContributionUGX: number;
  assignedHoldings: AssignedGoalHolding[];
  iconName: string; // Lucide icon identifier
  color: string;
  createdAt: string;
}

// ---------------- Financial Literacy Academy Types ----------------
export type LessonCategory = 'BASICS' | 'MOBILE_MONEY' | 'EQUITIES_VS_BONDS' | 'DIVIDENDS' | 'RISK_MANAGEMENT';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface AcademyLesson {
  id: string;
  title: string;
  subtitle: string;
  category: LessonCategory;
  durationMinutes: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  icon: string;
  sections: {
    heading: string;
    body: string;
    highlightTip?: string;
  }[];
  quiz: QuizQuestion[];
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  score?: number; // score percentage 0-100
  completedAt?: string;
}

// ---------------- AI News Summaries Types ----------------
export type NewsCategory = 'STOCKS' | 'ECONOMY' | 'DIVIDENDS' | 'REGULATION';

export interface AINewsSummaryData {
  summary: string;
  keyTakeaways: string[];
  marketImpact: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  simplifiedExplanation: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  category: NewsCategory;
  summarySnippet: string;
  fullContent: string;
  relatedSymbol?: string;
  readTime: string;
  aiSummary?: AINewsSummaryData;
}

// ---------------- AI Investment Coach Types ----------------
export interface CoachMessage {
  id: string;
  sender: 'USER' | 'COACH';
  text: string;
  timestamp: Date;
  stockContext?: {
    symbol: string;
    name: string;
    price: number;
  };
}

