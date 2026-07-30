import React, { useState } from 'react';
import { Stock, Timeframe } from '../types';
import { useStockContext } from '../context/StockContext';
import { InteractiveChart } from './InteractiveChart';
import { ArrowLeft, TrendingUp, TrendingDown, ShieldCheck, Info, PieChart, Coins, Sparkles } from 'lucide-react';

interface StockDetailProps {
  stock: Stock;
  onBack: () => void;
  onTriggerTrade: (stock: Stock, mode: 'BUY' | 'SELL') => void;
  onAskCoach?: (stock: Stock) => void;
}

export const StockDetail: React.FC<StockDetailProps> = ({ stock, onBack, onTriggerTrade, onAskCoach }) => {
  const { getHoldingForStock } = useStockContext();
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>('24H');

  const holding = getHoldingForStock(stock.symbol);
  const isPositive24h = stock.changePercent24h >= 0;

  // Compute position metrics
  const shares = holding ? holding.shares : 0;
  const avgPricePaid = holding ? holding.averagePricePaid : 0;
  const totalInvested = holding ? holding.totalInvested : 0;
  const totalHoldingsValue = shares * stock.price;
  const totalGainedUGX = totalHoldingsValue - totalInvested;
  const unrealizedPnLPercent = totalInvested > 0 ? (totalGainedUGX / totalInvested) * 100 : 0;

  return (
    <div className="w-full space-y-4 pb-12">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-slate-700 hover:text-blue-600 font-bold text-sm bg-white border border-slate-200 px-3 py-1.5 rounded-xl transition-all shadow-2xs hover:border-blue-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Markets</span>
        </button>

        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          USE Live Quotes
        </span>
      </div>

      {/* SECTION 1: Company Name on Top & Share Price Below It */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-2xl ${stock.logoBg} flex items-center justify-center font-black text-sm shadow-sm uppercase tracking-wider shrink-0`}
            >
              {stock.logoText}
            </div>
            <div>
              {/* Company Name on Top */}
              <h1 className="text-xl font-black text-slate-900 tracking-tight leading-tight">
                {stock.name}
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                  {stock.symbol}
                </span>
                <span className="text-xs text-slate-500">• {stock.sector}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Share Price Below It */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Share Price (UGX)</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900 tracking-tight">
                UGX {stock.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <div>
            {isPositive24h ? (
              <div className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl">
                <TrendingUp className="w-4 h-4" />
                <span>+UGX {stock.change24h.toFixed(2)} ({stock.changePercent24h}%)</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1 text-sm font-bold text-red-700 bg-red-50 border border-red-200 px-3 py-1 rounded-xl">
                <TrendingDown className="w-4 h-4" />
                <span>UGX {stock.change24h.toFixed(2)} ({stock.changePercent24h}%)</span>
              </div>
            )}
            <p className="text-[10px] text-slate-400 text-right mt-1">Last 24 hours change</p>
          </div>
        </div>
      </div>

      {/* SECTION 2: Graph showing how price moved in last 1hr, 24 hours, week, month, year */}
      <InteractiveChart
        history={stock.history}
        currentPrice={stock.price}
        previousClose={stock.previousClose}
        selectedTimeframe={selectedTimeframe}
        onTimeframeChange={setSelectedTimeframe}
      />

      {/* SECTION 3: YOUR POSITION & PORTFOLIO METRICS SECTION */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <PieChart className="w-5 h-5 text-blue-400" />
            <h2 className="font-extrabold text-base text-white tracking-tight">Your Position Metrics</h2>
          </div>
          {shares > 0 ? (
            <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950 border border-emerald-800 px-2.5 py-0.5 rounded-full">
              Active Position
            </span>
          ) : (
            <span className="text-xs font-semibold text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded-full">
              No Shares Owned
            </span>
          )}
        </div>

        {/* Total Holdings & Total Invested Highlight */}
        <div className="grid grid-cols-2 gap-3 my-4">
          <div className="bg-slate-800/90 rounded-2xl p-4 border border-slate-700/60">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Holdings</p>
            <p className="text-lg font-black text-white mt-1">
              UGX {totalHoldingsValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">Current market value</p>
          </div>

          <div className="bg-slate-800/90 rounded-2xl p-4 border border-slate-700/60">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Invested</p>
            <p className="text-lg font-black text-slate-200 mt-1">
              UGX {totalInvested.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">Capital deployed</p>
          </div>
        </div>

        {/* Detailed Metrics Table Grid */}
        <div className="grid grid-cols-2 xs:grid-cols-4 gap-2 pt-2 border-t border-slate-800/80 text-xs">
          <div>
            <span className="text-slate-400 text-[11px] block">Shares</span>
            <span className="font-bold text-slate-100 text-sm">{shares.toLocaleString()}</span>
          </div>

          <div>
            <span className="text-slate-400 text-[11px] block">Avg Price Paid</span>
            <span className="font-bold text-slate-100 text-sm">
              {avgPricePaid > 0 ? `UGX ${avgPricePaid.toFixed(2)}` : '—'}
            </span>
          </div>

          <div>
            <span className="text-slate-400 text-[11px] block">Total Gained</span>
            <span
              className={`font-bold text-sm ${
                totalGainedUGX >= 0 ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {totalGainedUGX >= 0 ? '+' : ''}
              UGX {totalGainedUGX.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div>
            <span className="text-slate-400 text-[11px] block">Unrealized P&L</span>
            <span
              className={`inline-block font-extrabold text-xs px-2 py-0.5 rounded-md mt-0.5 ${
                unrealizedPnLPercent >= 0
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}
            >
              {unrealizedPnLPercent >= 0 ? '▲ +' : '▼ '}
              {unrealizedPnLPercent.toFixed(2)}%
            </span>
          </div>
        </div>

        {/* ACTION BUTTONS: BUY & SELL */}
        <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-800">
          <button
            onClick={() => onTriggerTrade(stock, 'SELL')}
            disabled={shares <= 0}
            className={`w-full py-3.5 px-4 rounded-2xl font-extrabold text-sm transition-all flex items-center justify-center gap-1.5 ${
              shares > 0
                ? 'bg-white/10 hover:bg-white/20 text-white border border-slate-700 shadow-xs cursor-pointer active:scale-98'
                : 'bg-slate-800/40 text-slate-500 border border-slate-800 cursor-not-allowed'
            }`}
          >
            <span>Sell Shares</span>
          </button>

          <button
            onClick={() => onTriggerTrade(stock, 'BUY')}
            className="w-full py-3.5 px-4 rounded-2xl font-extrabold text-sm bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
          >
            <Coins className="w-4 h-4" />
            <span>Buy Shares</span>
          </button>
        </div>
      </div>

      {/* Company Fundamental Info Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
            <Info className="w-4 h-4 text-blue-600" />
            About {stock.name}
          </h3>

          {onAskCoach && (
            <button
              onClick={() => onAskCoach(stock)}
              className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold text-xs rounded-xl border border-indigo-200 transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Ask SenteAI Analysis
            </button>
          )}
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">{stock.description}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-xs">
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <span className="text-slate-400 text-[10px] block uppercase font-bold">Market Cap</span>
            <span className="font-extrabold text-slate-800 text-xs">UGX {stock.marketCapUGX}</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <span className="text-slate-400 text-[10px] block uppercase font-bold">24h High</span>
            <span className="font-extrabold text-slate-800 text-xs">
              UGX {stock.high24h.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <span className="text-slate-400 text-[10px] block uppercase font-bold">24h Low</span>
            <span className="font-extrabold text-slate-800 text-xs">
              UGX {stock.low24h.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <span className="text-slate-400 text-[10px] block uppercase font-bold">24h Volume</span>
            <span className="font-extrabold text-slate-800 text-xs">
              {stock.volume24h.toLocaleString()} Shares
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-slate-50 p-3 rounded-2xl border border-slate-200">
          <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
          <span>Listed on Uganda Securities Exchange (USE). Regulated by Capital Markets Authority Uganda.</span>
        </div>
      </div>
    </div>
  );
};
