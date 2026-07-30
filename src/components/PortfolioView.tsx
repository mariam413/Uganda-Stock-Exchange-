import React from 'react';
import { useStockContext } from '../context/StockContext';
import { Stock } from '../types';
import { PieChart, TrendingUp, TrendingDown, Coins, PlusCircle, ArrowUpRight, ShieldCheck, ShoppingBag } from 'lucide-react';

interface PortfolioViewProps {
  onSelectStock: (stock: Stock) => void;
  onTriggerTrade: (stock: Stock, mode: 'BUY' | 'SELL') => void;
  onExploreMarkets: () => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  onSelectStock,
  onTriggerTrade,
  onExploreMarkets,
}) => {
  const { wallet, holdings, stocks, getPortfolioMetrics } = useStockContext();
  const metrics = getPortfolioMetrics();

  const isOverallPositive = metrics.totalGainedUGX >= 0;

  return (
    <div className="w-full space-y-4 pb-12">
      {/* PORTFOLIO SUMMARY HERO CARD */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <PieChart className="w-5 h-5 text-blue-400" />
            <span className="font-extrabold text-sm text-blue-300 tracking-wide uppercase">
              Portfolio Performance
            </span>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-950 border border-emerald-800 px-2.5 py-0.5 rounded-full">
            Real-time Sync
          </span>
        </div>

        {/* Net Worth */}
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Net Worth (UGX)</p>
          <p className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">
            UGX {metrics.totalPortfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        {/* Portfolio Performance Metrics: Total Holdings & Total Gained */}
        <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-800 text-xs">
          <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700/50">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Total Holdings</span>
            <span className="font-extrabold text-white text-base mt-1 block">
              UGX {metrics.totalHoldingsValue.toLocaleString(undefined, { minimumFractionDigits: 0 })}
            </span>
          </div>

          <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700/50">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Total Gained</span>
            <span
              className={`font-extrabold text-base mt-1 block ${
                isOverallPositive ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {isOverallPositive ? '+' : ''}
              UGX {metrics.totalGainedUGX.toLocaleString(undefined, { minimumFractionDigits: 0 })}
            </span>
          </div>
        </div>
      </div>

      {/* ASSET ALLOCATION DISTRIBUTION BAR */}
      {holdings.length > 0 && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-xs">
            <h4 className="font-bold text-slate-900">Asset Allocation Breakdown</h4>
            <span className="text-slate-500 text-[11px]">{holdings.length} Active Stock Positions</span>
          </div>

          {/* Stacked bar */}
          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex">
            {holdings.map((h) => {
              const stock = stocks.find((s) => s.symbol.toLowerCase() === h.symbol.toLowerCase());
              const currentPrice = stock ? stock.price : h.averagePricePaid;
              const value = h.shares * currentPrice;
              const pct = metrics.totalHoldingsValue > 0 ? (value / metrics.totalHoldingsValue) * 100 : 0;
              return (
                <div
                  key={h.symbol}
                  style={{ width: `${pct}%` }}
                  className={`h-full ${stock ? stock.logoBg : 'bg-blue-600'}`}
                  title={`${h.symbol}: ${pct.toFixed(1)}%`}
                />
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 text-[11px] font-semibold pt-1">
            {holdings.map((h) => {
              const stock = stocks.find((s) => s.symbol.toLowerCase() === h.symbol.toLowerCase());
              const currentPrice = stock ? stock.price : h.averagePricePaid;
              const value = h.shares * currentPrice;
              const pct = metrics.totalHoldingsValue > 0 ? (value / metrics.totalHoldingsValue) * 100 : 0;
              return (
                <div key={h.symbol} className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${stock ? stock.logoBg : 'bg-blue-600'}`} />
                  <span className="text-slate-800 font-bold">{h.symbol}</span>
                  <span className="text-slate-400">({pct.toFixed(1)}%)</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* YOUR STOCK HOLDINGS LIST */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-slate-900 text-base">Your Stock Holdings</h3>
            <p className="text-xs text-slate-500">
              Company Name on top, Share Price below it, with P&L metrics and instant Buy/Sell buttons
            </p>
          </div>
          <button
            onClick={onExploreMarkets}
            className="flex items-center gap-1 text-xs font-bold text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-xl border border-blue-200 transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Buy More Stocks</span>
          </button>
        </div>

        {holdings.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-3xl border border-slate-200 p-6 space-y-3">
            <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
            <h4 className="font-bold text-slate-800 text-sm">No Active Share Positions</h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              You haven't purchased shares yet. Explore listed companies on the Uganda Securities Exchange to start investing!
            </p>
            <button
              onClick={onExploreMarkets}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-xl shadow-md transition-all cursor-pointer"
            >
              Explore Listed Companies
            </button>
          </div>
        ) : (
          holdings.map((h) => {
            const stock = stocks.find((s) => s.symbol.toLowerCase() === h.symbol.toLowerCase());
            if (!stock) return null;

            const currentPrice = stock.price;
            const currentHoldingsValue = h.shares * currentPrice;
            const itemGainedUGX = currentHoldingsValue - h.totalInvested;
            const itemPnLPct = h.totalInvested > 0 ? (itemGainedUGX / h.totalInvested) * 100 : 0;
            const isPos = itemGainedUGX >= 0;

            return (
              <div
                key={h.symbol}
                className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs hover:shadow-xs transition-all space-y-3"
              >
                {/* Top Row: Logo + Company Name on Top & Share price below it */}
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
                  <div
                    onClick={() => onSelectStock(stock)}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl ${stock.logoBg} flex items-center justify-center font-black text-xs shadow-xs uppercase tracking-wider shrink-0`}
                    >
                      {stock.logoText}
                    </div>
                    <div>
                      {/* Company Name on Top */}
                      <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                        {stock.name}
                      </h4>
                      {/* Share Price Below It */}
                      <p className="text-xs font-bold text-slate-500 mt-0.5">
                        Share Price:{' '}
                        <span className="text-slate-900 font-extrabold">
                          UGX {currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Holdings Value</p>
                    <p className="font-black text-slate-900 text-base">
                      UGX {currentHoldingsValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>

                {/* Performance Metrics Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Shares Owned</span>
                    <span className="font-extrabold text-slate-900 text-xs">
                      {h.shares.toLocaleString()} Shares
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Avg Price Paid</span>
                    <span className="font-extrabold text-slate-900 text-xs">
                      UGX {h.averagePricePaid.toFixed(2)}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Total Invested</span>
                    <span className="font-extrabold text-slate-800 text-xs">
                      UGX {h.totalInvested.toLocaleString(undefined, { minimumFractionDigits: 0 })}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Total Gained & P&L</span>
                    <span
                      className={`font-black text-xs ${
                        isPos ? 'text-emerald-600' : 'text-red-600'
                      }`}
                    >
                      {isPos ? '+' : ''}UGX {itemGainedUGX.toLocaleString(undefined, { minimumFractionDigits: 0 })} ({isPos ? '+' : ''}{itemPnLPct.toFixed(2)}%)
                    </span>
                  </div>
                </div>

                {/* Instant Action Buttons: Buy & Sell */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => onTriggerTrade(stock, 'SELL')}
                    className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs rounded-xl transition-colors border border-slate-200 cursor-pointer"
                  >
                    Sell Shares
                  </button>

                  <button
                    onClick={() => onTriggerTrade(stock, 'BUY')}
                    className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-xl transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Coins className="w-3.5 h-3.5" />
                    <span>Buy More</span>
                  </button>

                  <button
                    onClick={() => onSelectStock(stock)}
                    className="px-3 py-2 bg-white hover:bg-slate-50 text-blue-700 font-bold text-xs rounded-xl border border-blue-200 transition-colors cursor-pointer"
                  >
                    View Chart
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
