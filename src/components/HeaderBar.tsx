import React from 'react';
import { useStockContext } from '../context/StockContext';
import { Smartphone, Monitor, RefreshCw, Radio, Wallet } from 'lucide-react';

interface HeaderBarProps {
  isMobileFrame: boolean;
  setIsMobileFrame: (val: boolean) => void;
  onOpenWallet: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  isMobileFrame,
  setIsMobileFrame,
  onOpenWallet,
}) => {
  const { wallet, isLiveMarket, setIsLiveMarket, resetDemoData } = useStockContext();

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 px-4 py-3 shadow-md">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Market Status */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white text-lg tracking-wider shadow-sm">
            USE
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-base tracking-tight text-white leading-none">
                Uganda Securities Exchange
              </h1>
              <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-blue-950 text-blue-300 border border-blue-800/80 rounded-sm">
                USE Trade
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <button
                onClick={() => setIsLiveMarket(!isLiveMarket)}
                className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium transition-all ${
                  isLiveMarket
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
                title="Toggle Real-time market tick updates"
              >
                <Radio className={`w-3 h-3 ${isLiveMarket ? 'animate-pulse text-emerald-400' : ''}`} />
                <span>{isLiveMarket ? 'USE Live Market' : 'Market Paused'}</span>
              </button>
              <span className="text-slate-400 text-xs hidden md:inline">• Currency: UGX</span>
            </div>
          </div>
        </div>

        {/* Wallet Balance Badge & Controls */}
        <div className="flex items-center gap-2.5">
          {/* Cash Balance Quick Pill */}
          <button
            onClick={onOpenWallet}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl px-3 py-1.5 transition-all group"
          >
            <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Wallet className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-slate-400 uppercase font-semibold leading-none">Cash Balance</p>
              <p className="text-xs font-extrabold text-emerald-400 leading-tight">
                UGX {wallet.cashBalanceUGX.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </p>
            </div>
          </button>

          {/* Toggle Mobile App Frame View vs Responsive Desktop View */}
          <div className="hidden sm:flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => setIsMobileFrame(true)}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                isMobileFrame
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="View as Mobile App Frame (Chipper style)"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>App UI</span>
            </button>
            <button
              onClick={() => setIsMobileFrame(false)}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                !isMobileFrame
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Full Responsive Dashboard View"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Full View</span>
            </button>
          </div>

          {/* Reset Demo Data Button */}
          <button
            onClick={resetDemoData}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
            title="Reset wallet, positions & stocks data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
