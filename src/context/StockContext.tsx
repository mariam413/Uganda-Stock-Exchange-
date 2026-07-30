import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Stock,
  Holding,
  Transaction,
  UserWallet,
  MobileMoneyProvider,
  InvestmentGoal,
  LessonProgress,
  NewsArticle,
  CoachMessage,
  AINewsSummaryData,
} from '../types';
import { INITIAL_STOCKS } from '../data/mockStocks';
import { INITIAL_GOALS } from '../data/mockGoals';
import { INITIAL_LESSONS } from '../data/mockAcademy';
import { INITIAL_NEWS_ARTICLES } from '../data/mockNews';

interface StockContextType {
  stocks: Stock[];
  selectedStock: Stock | null;
  setSelectedStock: (stock: Stock | null) => void;
  wallet: UserWallet;
  holdings: Holding[];
  transactions: Transaction[];
  isLiveMarket: boolean;
  setIsLiveMarket: (live: boolean) => void;

  // Trading & Wallet
  buyStock: (stock: Stock, shares: number) => { success: boolean; message: string; tx?: Transaction };
  sellStock: (stock: Stock, shares: number) => { success: boolean; message: string; tx?: Transaction };
  depositFunds: (provider: MobileMoneyProvider, amount: number, phoneNumber: string) => Promise<{ success: boolean; tx: Transaction }>;
  withdrawFunds: (provider: MobileMoneyProvider, amount: number, phoneNumber: string) => Promise<{ success: boolean; message: string; tx?: Transaction }>;
  getHoldingForStock: (symbol: string) => Holding | undefined;
  getPortfolioMetrics: () => {
    totalHoldingsValue: number;
    totalInvested: number;
    totalGainedUGX: number;
    unrealizedPnLPercent: number;
    totalPortfolioValue: number;
  };

  // Goal-Based Investing
  goals: InvestmentGoal[];
  addGoal: (newGoal: Omit<InvestmentGoal, 'id' | 'createdAt'>) => void;
  updateGoal: (id: string, updated: Partial<InvestmentGoal>) => void;
  deleteGoal: (id: string) => void;
  allocateCashToGoal: (goalId: string, amountUGX: number) => { success: boolean; message: string };
  assignSharesToGoal: (goalId: string, symbol: string, shares: number) => { success: boolean; message: string };

  // Financial Literacy Academy
  lessonProgress: Record<string, LessonProgress>; // lessonId -> progress
  saveLessonScore: (lessonId: string, scorePercent: number) => void;

  // AI News Summaries
  newsArticles: NewsArticle[];
  summarizeNewsArticle: (articleId: string) => Promise<AINewsSummaryData | null>;
  isSummarizingNews: Record<string, boolean>;

  // AI Investment Coach
  coachMessages: CoachMessage[];
  sendCoachMessage: (promptText: string, stockContext?: Stock) => Promise<void>;
  isCoachThinking: boolean;

  resetDemoData: () => void;
}

const StockContext = createContext<StockContextType | undefined>(undefined);

// Initial sample portfolio so user sees live analytics right away
const INITIAL_HOLDINGS: Holding[] = [
  {
    stockId: 'mtnu',
    symbol: 'MTNU',
    shares: 2500,
    averagePricePaid: 165.0,
    totalInvested: 412500, // 2500 * 165
  },
  {
    stockId: 'airtel',
    symbol: 'AIRTEL UGANDA',
    shares: 3000,
    averagePricePaid: 85.0,
    totalInvested: 255000, // 3000 * 85
  },
  {
    stockId: 'sbu',
    symbol: 'SBU',
    shares: 5000,
    averagePricePaid: 40.0,
    totalInvested: 200000, // 5000 * 40
  },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-101',
    type: 'DEPOSIT',
    amountUGX: 1500000,
    provider: 'MTN',
    phoneNumber: '+256 772 123 456',
    status: 'COMPLETED',
    timestamp: new Date(Date.now() - 86400000 * 3),
    referenceCode: 'MOMO-7893241',
  },
  {
    id: 'tx-102',
    type: 'BUY',
    symbol: 'MTNU',
    companyName: 'MTN Uganda Ltd',
    shares: 2500,
    pricePerShare: 165.0,
    amountUGX: 412500,
    status: 'COMPLETED',
    timestamp: new Date(Date.now() - 86400000 * 2),
    referenceCode: 'USE-BUY-99231',
  },
  {
    id: 'tx-103',
    type: 'BUY',
    symbol: 'AIRTEL UGANDA',
    companyName: 'Airtel Uganda Limited',
    shares: 3000,
    pricePerShare: 85.0,
    amountUGX: 255000,
    status: 'COMPLETED',
    timestamp: new Date(Date.now() - 86400000 * 1),
    referenceCode: 'USE-BUY-99232',
  },
  {
    id: 'tx-104',
    type: 'BUY',
    symbol: 'SBU',
    companyName: 'Stanbic Bank Uganda Ltd',
    shares: 5000,
    pricePerShare: 40.0,
    amountUGX: 200000,
    status: 'COMPLETED',
    timestamp: new Date(Date.now() - 3600000 * 5),
    referenceCode: 'USE-BUY-99233',
  },
];

const INITIAL_COACH_MESSAGES: CoachMessage[] = [
  {
    id: 'msg-welcome',
    sender: 'COACH',
    text: `Oli otya! 👋 Welcome to your **SenteAI Uganda Stock Coach**. 

I am your personal AI financial advisor for the Uganda Securities Exchange (USE). Ask me anything about:
- **USE Stocks**: MTN Uganda, Airtel, Stanbic Bank, Umeme, DFCU, etc.
- **Mobile Money Investing**: How to deposit, trade, and receive MoMo dividends.
- **Financial Planning**: Treasury bills vs equities, withholding taxes (15%), or building a Kampala real estate deposit!

How can I help you grow your wealth today?`,
    timestamp: new Date(),
  },
];

export const StockProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stocks, setStocks] = useState<Stock[]>(() => {
    const saved = localStorage.getItem('use_stocks');
    return saved ? JSON.parse(saved) : INITIAL_STOCKS;
  });

  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [isLiveMarket, setIsLiveMarket] = useState<boolean>(true);

  const [wallet, setWallet] = useState<UserWallet>(() => {
    const saved = localStorage.getItem('use_wallet');
    return saved
      ? JSON.parse(saved)
      : {
          cashBalanceUGX: 632500,
          mtnPhoneNumber: '+256 772 123 456',
          airtelPhoneNumber: '+256 701 987 654',
        };
  });

  const [holdings, setHoldings] = useState<Holding[]>(() => {
    const saved = localStorage.getItem('use_holdings');
    return saved ? JSON.parse(saved) : INITIAL_HOLDINGS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('use_transactions');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((t: any) => ({ ...t, timestamp: new Date(t.timestamp) }));
    }
    return INITIAL_TRANSACTIONS;
  });

  // Goal-Based Investing State
  const [goals, setGoals] = useState<InvestmentGoal[]>(() => {
    const saved = localStorage.getItem('use_goals');
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });

  // Academy Lesson Progress State
  const [lessonProgress, setLessonProgress] = useState<Record<string, LessonProgress>>(() => {
    const saved = localStorage.getItem('use_lesson_progress');
    return saved ? JSON.parse(saved) : {};
  });

  // News Articles State
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>(() => {
    const saved = localStorage.getItem('use_news_articles');
    return saved ? JSON.parse(saved) : INITIAL_NEWS_ARTICLES;
  });

  const [isSummarizingNews, setIsSummarizingNews] = useState<Record<string, boolean>>({});

  // AI Investment Coach State
  const [coachMessages, setCoachMessages] = useState<CoachMessage[]>(() => {
    const saved = localStorage.getItem('use_coach_messages');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }));
    }
    return INITIAL_COACH_MESSAGES;
  });

  const [isCoachThinking, setIsCoachThinking] = useState<boolean>(false);

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem('use_stocks', JSON.stringify(stocks));
  }, [stocks]);

  useEffect(() => {
    localStorage.setItem('use_wallet', JSON.stringify(wallet));
  }, [wallet]);

  useEffect(() => {
    localStorage.setItem('use_holdings', JSON.stringify(holdings));
  }, [holdings]);

  useEffect(() => {
    localStorage.setItem('use_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('use_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('use_lesson_progress', JSON.stringify(lessonProgress));
  }, [lessonProgress]);

  useEffect(() => {
    localStorage.setItem('use_news_articles', JSON.stringify(newsArticles));
  }, [newsArticles]);

  useEffect(() => {
    localStorage.setItem('use_coach_messages', JSON.stringify(coachMessages));
  }, [coachMessages]);

  // Sync selectedStock with updated stock list
  useEffect(() => {
    if (selectedStock) {
      const updated = stocks.find((s) => s.id === selectedStock.id);
      if (updated) setSelectedStock(updated);
    }
  }, [stocks]);

  // Real-time market tick simulation engine
  useEffect(() => {
    if (!isLiveMarket) return;

    const interval = setInterval(() => {
      setStocks((prevStocks) => {
        const countToUpdate = Math.floor(Math.random() * 3) + 1;
        const indicesToUpdate = new Set<number>();
        while (indicesToUpdate.size < countToUpdate) {
          indicesToUpdate.add(Math.floor(Math.random() * prevStocks.length));
        }

        return prevStocks.map((stock, idx) => {
          if (!indicesToUpdate.has(idx)) return stock;

          const deltaPercent = (Math.random() - 0.49) * 0.008;
          const rawPrice = stock.price * (1 + deltaPercent);
          const newPrice = Number(rawPrice.toFixed(2));
          const change24h = Number((newPrice - stock.previousClose).toFixed(2));
          const changePercent24h = Number(((change24h / stock.previousClose) * 100).toFixed(2));

          const updatedHistory = { ...stock.history };
          if (updatedHistory['1H'] && updatedHistory['1H'].length > 0) {
            const lastPoint = updatedHistory['1H'][updatedHistory['1H'].length - 1];
            updatedHistory['1H'] = [
              ...updatedHistory['1H'].slice(0, -1),
              { ...lastPoint, price: newPrice },
            ];
          }

          return {
            ...stock,
            price: newPrice,
            change24h,
            changePercent24h,
            high24h: Math.max(stock.high24h, newPrice),
            low24h: Math.min(stock.low24h, newPrice),
            history: updatedHistory,
          };
        });
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isLiveMarket]);

  const getHoldingForStock = (symbol: string) => {
    return holdings.find((h) => h.symbol.toLowerCase() === symbol.toLowerCase());
  };

  const getPortfolioMetrics = () => {
    let totalHoldingsValue = 0;
    let totalInvested = 0;

    holdings.forEach((h) => {
      const currentStock = stocks.find((s) => s.symbol.toLowerCase() === h.symbol.toLowerCase());
      const currentPrice = currentStock ? currentStock.price : h.averagePricePaid;
      totalHoldingsValue += h.shares * currentPrice;
      totalInvested += h.totalInvested;
    });

    const totalGainedUGX = totalHoldingsValue - totalInvested;
    const unrealizedPnLPercent = totalInvested > 0 ? (totalGainedUGX / totalInvested) * 100 : 0;
    const totalPortfolioValue = wallet.cashBalanceUGX + totalHoldingsValue;

    return {
      totalHoldingsValue,
      totalInvested,
      totalGainedUGX,
      unrealizedPnLPercent,
      totalPortfolioValue,
    };
  };

  const buyStock = (stock: Stock, shares: number) => {
    const totalCost = Number((shares * stock.price).toFixed(2));

    if (totalCost > wallet.cashBalanceUGX) {
      return {
        success: false,
        message: `Insufficient wallet balance. You need UGX ${totalCost.toLocaleString()} but have UGX ${wallet.cashBalanceUGX.toLocaleString()}.`,
      };
    }

    setWallet((prev) => ({
      ...prev,
      cashBalanceUGX: Number((prev.cashBalanceUGX - totalCost).toFixed(2)),
    }));

    setHoldings((prevHoldings) => {
      const existing = prevHoldings.find((h) => h.symbol.toLowerCase() === stock.symbol.toLowerCase());
      if (existing) {
        const newShares = existing.shares + shares;
        const newInvested = existing.totalInvested + totalCost;
        const newAvgPrice = Number((newInvested / newShares).toFixed(2));
        return prevHoldings.map((h) =>
          h.symbol.toLowerCase() === stock.symbol.toLowerCase()
            ? { ...h, shares: newShares, totalInvested: newInvested, averagePricePaid: newAvgPrice }
            : h
        );
      } else {
        return [
          ...prevHoldings,
          {
            stockId: stock.id,
            symbol: stock.symbol,
            shares,
            averagePricePaid: stock.price,
            totalInvested: totalCost,
          },
        ];
      }
    });

    const ref = `USE-BUY-${Math.floor(100000 + Math.random() * 900000)}`;
    const tx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'BUY',
      symbol: stock.symbol,
      companyName: stock.name,
      shares,
      pricePerShare: stock.price,
      amountUGX: totalCost,
      status: 'COMPLETED',
      timestamp: new Date(),
      referenceCode: ref,
    };

    setTransactions((prev) => [tx, ...prev]);

    return {
      success: true,
      message: `Successfully purchased ${shares.toLocaleString()} shares of ${stock.symbol} for UGX ${totalCost.toLocaleString()}.`,
      tx,
    };
  };

  const sellStock = (stock: Stock, shares: number) => {
    const existingHolding = getHoldingForStock(stock.symbol);

    if (!existingHolding || existingHolding.shares < shares) {
      const owned = existingHolding ? existingHolding.shares : 0;
      return {
        success: false,
        message: `Invalid sell quantity. You own ${owned.toLocaleString()} shares of ${stock.symbol}.`,
      };
    }

    const totalRevenue = Number((shares * stock.price).toFixed(2));

    setWallet((prev) => ({
      ...prev,
      cashBalanceUGX: Number((prev.cashBalanceUGX + totalRevenue).toFixed(2)),
    }));

    setHoldings((prevHoldings) => {
      return prevHoldings
        .map((h) => {
          if (h.symbol.toLowerCase() === stock.symbol.toLowerCase()) {
            const remainingShares = h.shares - shares;
            if (remainingShares <= 0) return null;
            const newInvested = Number((remainingShares * h.averagePricePaid).toFixed(2));
            return {
              ...h,
              shares: remainingShares,
              totalInvested: newInvested,
            };
          }
          return h;
        })
        .filter(Boolean) as Holding[];
    });

    const ref = `USE-SELL-${Math.floor(100000 + Math.random() * 900000)}`;
    const tx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'SELL',
      symbol: stock.symbol,
      companyName: stock.name,
      shares,
      pricePerShare: stock.price,
      amountUGX: totalRevenue,
      status: 'COMPLETED',
      timestamp: new Date(),
      referenceCode: ref,
    };

    setTransactions((prev) => [tx, ...prev]);

    return {
      success: true,
      message: `Successfully sold ${shares.toLocaleString()} shares of ${stock.symbol} for UGX ${totalRevenue.toLocaleString()}.`,
      tx,
    };
  };

  const depositFunds = async (provider: MobileMoneyProvider, amount: number, phoneNumber: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setWallet((prev) => ({
      ...prev,
      cashBalanceUGX: Number((prev.cashBalanceUGX + amount).toFixed(2)),
      ...(provider === 'MTN' ? { mtnPhoneNumber: phoneNumber } : { airtelPhoneNumber: phoneNumber }),
    }));

    const ref = `${provider === 'MTN' ? 'MOMO' : 'AIRTEL'}-${Math.floor(1000000 + Math.random() * 9000000)}`;
    const tx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'DEPOSIT',
      amountUGX: amount,
      provider,
      phoneNumber,
      status: 'COMPLETED',
      timestamp: new Date(),
      referenceCode: ref,
    };

    setTransactions((prev) => [tx, ...prev]);

    return {
      success: true,
      tx,
    };
  };

  const withdrawFunds = async (provider: MobileMoneyProvider, amount: number, phoneNumber: string) => {
    if (amount > wallet.cashBalanceUGX) {
      return {
        success: false,
        message: `Insufficient cash balance. Maximum withdrawable cash is UGX ${wallet.cashBalanceUGX.toLocaleString()}.`,
      };
    }

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setWallet((prev) => ({
      ...prev,
      cashBalanceUGX: Number((prev.cashBalanceUGX - amount).toFixed(2)),
      ...(provider === 'MTN' ? { mtnPhoneNumber: phoneNumber } : { airtelPhoneNumber: phoneNumber }),
    }));

    const ref = `WDR-${provider}-${Math.floor(1000000 + Math.random() * 9000000)}`;
    const tx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'WITHDRAW',
      amountUGX: amount,
      provider,
      phoneNumber,
      status: 'COMPLETED',
      timestamp: new Date(),
      referenceCode: ref,
    };

    setTransactions((prev) => [tx, ...prev]);

    return {
      success: true,
      message: `Withdrawal of UGX ${amount.toLocaleString()} to ${provider} Mobile Money (${phoneNumber}) processed successfully!`,
      tx,
    };
  };

  // ---------------- Goal-Based Investing Functions ----------------
  const addGoal = (newGoalData: Omit<InvestmentGoal, 'id' | 'createdAt'>) => {
    const created: InvestmentGoal = {
      ...newGoalData,
      id: `goal-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setGoals((prev) => [created, ...prev]);
  };

  const updateGoal = (id: string, updated: Partial<InvestmentGoal>) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...updated } : g)));
  };

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const allocateCashToGoal = (goalId: string, amountUGX: number) => {
    if (amountUGX <= 0) {
      return { success: false, message: 'Please enter a valid amount greater than 0 UGX.' };
    }
    if (amountUGX > wallet.cashBalanceUGX) {
      return {
        success: false,
        message: `Insufficient wallet cash. You have UGX ${wallet.cashBalanceUGX.toLocaleString()} available.`,
      };
    }

    // Deduct from wallet cash balance
    setWallet((prev) => ({
      ...prev,
      cashBalanceUGX: Number((prev.cashBalanceUGX - amountUGX).toFixed(2)),
    }));

    // Add to goal cash allocated
    setGoals((prev) =>
      prev.map((g) =>
        g.id === goalId ? { ...g, currentCashAllocatedUGX: g.currentCashAllocatedUGX + amountUGX } : g
      )
    );

    return {
      success: true,
      message: `Successfully allocated UGX ${amountUGX.toLocaleString()} to goal savings!`,
    };
  };

  const assignSharesToGoal = (goalId: string, symbol: string, shares: number) => {
    const holding = getHoldingForStock(symbol);
    if (!holding || holding.shares < shares) {
      const owned = holding ? holding.shares : 0;
      return {
        success: false,
        message: `You only own ${owned.toLocaleString()} shares of ${symbol}.`,
      };
    }

    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== goalId) return g;

        const existingIdx = g.assignedHoldings.findIndex(
          (h) => h.symbol.toLowerCase() === symbol.toLowerCase()
        );
        let updatedAssigned = [...g.assignedHoldings];

        if (existingIdx >= 0) {
          updatedAssigned[existingIdx] = {
            ...updatedAssigned[existingIdx],
            sharesAllocated: updatedAssigned[existingIdx].sharesAllocated + shares,
          };
        } else {
          updatedAssigned.push({ symbol, sharesAllocated: shares });
        }

        return {
          ...g,
          assignedHoldings: updatedAssigned,
        };
      })
    );

    return {
      success: true,
      message: `Successfully assigned ${shares.toLocaleString()} shares of ${symbol} to this goal!`,
    };
  };

  // ---------------- Financial Literacy Academy Functions ----------------
  const saveLessonScore = (lessonId: string, scorePercent: number) => {
    setLessonProgress((prev) => ({
      ...prev,
      [lessonId]: {
        lessonId,
        completed: true,
        score: scorePercent,
        completedAt: new Date().toISOString(),
      },
    }));
  };

  // ---------------- AI News Summaries Functions ----------------
  const summarizeNewsArticle = async (articleId: string): Promise<AINewsSummaryData | null> => {
    const article = newsArticles.find((a) => a.id === articleId);
    if (!article) return null;

    if (article.aiSummary) {
      return article.aiSummary; // Return cached AI summary
    }

    setIsSummarizingNews((prev) => ({ ...prev, [articleId]: true }));

    try {
      const res = await fetch('/api/news/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: article.title,
          content: article.fullContent,
          symbol: article.relatedSymbol,
        }),
      });

      if (!res.ok) throw new Error('Failed to summarize news.');

      const data: AINewsSummaryData = await res.json();

      setNewsArticles((prev) =>
        prev.map((a) => (a.id === articleId ? { ...a, aiSummary: data } : a))
      );

      return data;
    } catch (err) {
      console.error('Failed to summarize news via API:', err);
      // Fallback fallback AI summary
      const fallback: AINewsSummaryData = {
        summary: `${article.title}: Analysis indicates key economic and stock market implications for Ugandan retail investors.`,
        keyTakeaways: [
          'Track official Uganda Securities Exchange dividend announcements.',
          'Consider long-term holding to compound returns over 3-5 years.',
          'Deduct 15% withholding tax when projecting dividend net cash flows.',
        ],
        marketImpact: 'POSITIVE',
        simplifiedExplanation: 'This news highlights positive commercial activity that benefits Ugandan investors.',
      };
      setNewsArticles((prev) =>
        prev.map((a) => (a.id === articleId ? { ...a, aiSummary: fallback } : a))
      );
      return fallback;
    } finally {
      setIsSummarizingNews((prev) => ({ ...prev, [articleId]: false }));
    }
  };

  // ---------------- AI Investment Coach Functions ----------------
  const sendCoachMessage = async (promptText: string, stockContext?: Stock) => {
    const userMsg: CoachMessage = {
      id: `msg-${Date.now()}`,
      sender: 'USER',
      text: promptText,
      timestamp: new Date(),
      stockContext: stockContext ? { symbol: stockContext.symbol, name: stockContext.name, price: stockContext.price } : undefined,
    };

    setCoachMessages((prev) => [...prev, userMsg]);
    setIsCoachThinking(true);

    try {
      const contextData = {
        walletCashUGX: wallet.cashBalanceUGX,
        holdings: holdings.map((h) => ({
          symbol: h.symbol,
          shares: h.shares,
          avgPricePaid: h.averagePricePaid,
          currentPrice: stocks.find((s) => s.symbol === h.symbol)?.price,
        })),
        goals: goals.map((g) => ({ title: g.title, targetUGX: g.targetAmountUGX, currentCashUGX: g.currentCashAllocatedUGX })),
        selectedStock: stockContext ? { symbol: stockContext.symbol, price: stockContext.price, sector: stockContext.sector } : null,
      };

      const res = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          context: contextData,
        }),
      });

      const data = await res.json();
      const botMsg: CoachMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'COACH',
        text: data.answer || "I am currently updating my USE market data. Please ask me again shortly!",
        timestamp: new Date(),
      };

      setCoachMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Error calling /api/coach:', err);
      const errorMsg: CoachMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'COACH',
        text: "Apologies, I encountered a temporary connection issue. However, remember that investing in dividend-paying USE stocks like MTNU and SBU via Mobile Money offers steady wealth accumulation in Uganda!",
        timestamp: new Date(),
      };
      setCoachMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsCoachThinking(false);
    }
  };

  const resetDemoData = () => {
    setStocks(INITIAL_STOCKS);
    setWallet({
      cashBalanceUGX: 632500,
      mtnPhoneNumber: '+256 772 123 456',
      airtelPhoneNumber: '+256 701 987 654',
    });
    setHoldings(INITIAL_HOLDINGS);
    setTransactions(INITIAL_TRANSACTIONS);
    setGoals(INITIAL_GOALS);
    setLessonProgress({});
    setNewsArticles(INITIAL_NEWS_ARTICLES);
    setCoachMessages(INITIAL_COACH_MESSAGES);
    localStorage.removeItem('use_stocks');
    localStorage.removeItem('use_wallet');
    localStorage.removeItem('use_holdings');
    localStorage.removeItem('use_transactions');
    localStorage.removeItem('use_goals');
    localStorage.removeItem('use_lesson_progress');
    localStorage.removeItem('use_news_articles');
    localStorage.removeItem('use_coach_messages');
  };

  return (
    <StockContext.Provider
      value={{
        stocks,
        selectedStock,
        setSelectedStock,
        wallet,
        holdings,
        transactions,
        isLiveMarket,
        setIsLiveMarket,
        buyStock,
        sellStock,
        depositFunds,
        withdrawFunds,
        getHoldingForStock,
        getPortfolioMetrics,
        goals,
        addGoal,
        updateGoal,
        deleteGoal,
        allocateCashToGoal,
        assignSharesToGoal,
        lessonProgress,
        saveLessonScore,
        newsArticles,
        summarizeNewsArticle,
        isSummarizingNews,
        coachMessages,
        sendCoachMessage,
        isCoachThinking,
        resetDemoData,
      }}
    >
      {children}
    </StockContext.Provider>
  );
};

export const useStockContext = () => {
  const context = useContext(StockContext);
  if (!context) {
    throw new Error('useStockContext must be used within a StockProvider');
  }
  return context;
};
