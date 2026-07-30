import React, { useState } from 'react';
import { StockProvider, useStockContext } from './context/StockContext';
import { HeaderBar } from './components/HeaderBar';
import { StockList } from './components/StockList';
import { StockDetail } from './components/StockDetail';
import { PortfolioView } from './components/PortfolioView';
import { WalletView } from './components/WalletView';
import { TransactionsHistory } from './components/TransactionsHistory';
import { TransactionModal } from './components/TransactionModal';
import { AICoachView } from './components/AICoachView';
import { AcademyView } from './components/AcademyView';
import { GoalsView } from './components/GoalsView';
import { AINewsView } from './components/AINewsView';
import { BottomNav, NavTab } from './components/BottomNav';
import { Stock, Transaction } from './types';
import { Wifi, Battery, Signal } from 'lucide-react';

function AppContent() {
  const { stocks, selectedStock, setSelectedStock } = useStockContext();

  const [activeTab, setActiveTab] = useState<NavTab>('MARKETS');
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(true);
  const [coachInitialPrompt, setCoachInitialPrompt] = useState<string | undefined>(undefined);

  const [tradeModalState, setTradeModalState] = useState<{
    isOpen: boolean;
    stock: Stock | null;
    mode: 'BUY' | 'SELL';
  }>({
    isOpen: false,
    stock: null,
    mode: 'BUY',
  });

  const handleOpenTrade = (stock: Stock, mode: 'BUY' | 'SELL') => {
    setTradeModalState({
      isOpen: true,
      stock,
      mode,
    });
  };

  const handleCloseTrade = () => {
    setTradeModalState({
      isOpen: false,
      stock: null,
      mode: 'BUY',
    });
  };

  const handleAskCoachForStock = (stock: Stock) => {
    setCoachInitialPrompt(`Provide a quick fundamental analysis and dividend outlook for ${stock.name} (${stock.symbol}) listed on the Uganda Securities Exchange.`);
    setSelectedStock(null);
    setActiveTab('COACH');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-900 font-sans flex flex-col selection:bg-blue-200">
      <HeaderBar
        isMobileFrame={isMobileFrame}
        setIsMobileFrame={setIsMobileFrame}
        onOpenWallet={() => {
          setSelectedStock(null);
          setActiveTab('WALLET');
        }}
      />

      {/* Main Container Wrapper */}
      <main className="flex-1 flex justify-center p-2 sm:p-4 md:p-6 overflow-x-hidden">
        <div
          className={`w-full transition-all duration-300 ${
            isMobileFrame
              ? 'max-w-md bg-slate-100 rounded-[40px] border-8 border-slate-900 shadow-2xl relative overflow-hidden flex flex-col min-h-[780px] my-2'
              : 'max-w-4xl bg-slate-100 rounded-3xl p-4 sm:p-6 shadow-xl border border-slate-800'
          }`}
        >
          {/* Mobile Phone Mock Top Status Bar */}
          {isMobileFrame && (
            <div className="bg-white px-6 pt-3 pb-2 flex items-center justify-between text-xs text-slate-800 font-bold border-b border-slate-100 select-none">
              <span>9:41</span>
              <div className="w-16 h-3.5 bg-slate-900 rounded-full mx-auto -mt-1 shadow-inner" />
              <div className="flex items-center gap-1.5 text-slate-700">
                <Signal className="w-3.5 h-3.5" />
                <Wifi className="w-3.5 h-3.5" />
                <Battery className="w-4 h-4 text-slate-900" />
              </div>
            </div>
          )}

          {/* Main View Area */}
          <div className="flex-1 p-3 sm:p-4 overflow-y-auto pb-20 no-scrollbar">
            {selectedStock ? (
              <StockDetail
                stock={selectedStock}
                onBack={() => setSelectedStock(null)}
                onTriggerTrade={(st, mode) => handleOpenTrade(st, mode)}
                onAskCoach={(st) => handleAskCoachForStock(st)}
              />
            ) : activeTab === 'MARKETS' ? (
              <StockList
                stocks={stocks}
                onSelectStock={(st) => setSelectedStock(st)}
              />
            ) : activeTab === 'PORTFOLIO' ? (
              <PortfolioView
                onSelectStock={(st) => setSelectedStock(st)}
                onTriggerTrade={(st, mode) => handleOpenTrade(st, mode)}
                onExploreMarkets={() => setActiveTab('MARKETS')}
              />
            ) : activeTab === 'GOALS' ? (
              <GoalsView />
            ) : activeTab === 'COACH' ? (
              <AICoachView initialPrompt={coachInitialPrompt} />
            ) : activeTab === 'ACADEMY' ? (
              <AcademyView />
            ) : activeTab === 'NEWS' ? (
              <AINewsView />
            ) : activeTab === 'WALLET' ? (
              <WalletView />
            ) : (
              <TransactionsHistory />
            )}
          </div>

          {/* Bottom Nav Bar */}
          <BottomNav
            activeTab={selectedStock ? 'MARKETS' : activeTab}
            onChangeTab={(tab) => {
              setSelectedStock(null);
              setActiveTab(tab);
            }}
          />
        </div>
      </main>

      {/* Buy & Sell Transaction Modal */}
      {tradeModalState.isOpen && tradeModalState.stock && (
        <TransactionModal
          stock={tradeModalState.stock}
          mode={tradeModalState.mode}
          onClose={handleCloseTrade}
          onSuccess={() => {}}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <StockProvider>
      <AppContent />
    </StockProvider>
  );
}
