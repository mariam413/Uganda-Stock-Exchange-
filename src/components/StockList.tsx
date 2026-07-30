import React, { useState } from 'react';
import { Stock } from '../types';
import { Search, TrendingUp, TrendingDown, ChevronRight, Sparkles, Building2 } from 'lucide-react';

interface StockListProps {
  stocks: Stock[];
  onSelectStock: (stock: Stock) => void;
}

export const StockList: React.FC<StockListProps> = ({ stocks, onSelectStock }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('ALL');

  const sectors = ['ALL', 'POPULAR', 'Telecommunications', 'Banking & Finance', 'Consumer Goods', 'Utilities & Power'];

  const filteredStocks = stocks.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.sector.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedSector === 'ALL') return true;
    if (selectedSector === 'POPULAR') return s.isPopular;
    return s.sector.toLowerCase().includes(selectedSector.toLowerCase());
  });

  return (
    <div className="w-full space-y-4">
      {/* Search Bar - Chipper Style */}
      <div className="relative w-full">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search company or ticker (e.g. MTNU, AIRTEL, SBU)..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-2xs"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600"
          >
            Clear
          </button>
        )}
      </div>

      {/* Filter Sector Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs font-semibold">
        {sectors.map((sector) => {
          const isActive = selectedSector === sector;
          return (
            <button
              key={sector}
              onClick={() => setSelectedSector(sector)}
              className={`px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-xs font-bold'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {sector === 'ALL' ? 'All Listed Stocks' : sector === 'POPULAR' ? '🔥 Most Popular' : sector}
            </button>
          );
        })}
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
            {selectedSector === 'POPULAR' ? 'Most Popular Stocks' : 'Listed Companies'}
          </h2>
          <p className="text-xs text-slate-500">
            Tap any company to view chart, live price metrics & buy shares
          </p>
        </div>
        <span className="text-xs font-bold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
          {filteredStocks.length} Companies
        </span>
      </div>

      {/* Stock Cards List */}
      <div className="space-y-2.5">
        {filteredStocks.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-slate-200 p-6">
            <Building2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="font-bold text-slate-700 text-sm">No companies found</p>
            <p className="text-xs text-slate-400 mt-1">Try searching for MTNU, AIRTEL, SBU, or DFCU</p>
          </div>
        ) : (
          filteredStocks.map((stock) => {
            const isPositive = stock.changePercent24h >= 0;
            return (
              <div
                key={stock.id}
                onClick={() => onSelectStock(stock)}
                className="group bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-blue-200 rounded-2xl p-3.5 flex items-center justify-between cursor-pointer transition-all shadow-2xs hover:shadow-sm active:scale-[0.99]"
              >
                {/* Logo & Company Name */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl ${stock.logoBg} flex items-center justify-center font-black text-xs shadow-xs uppercase tracking-wider shrink-0`}
                  >
                    {stock.logoText}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-slate-900 text-sm truncate group-hover:text-blue-600 transition-colors">
                        {stock.name}
                      </h3>
                      {stock.isPopular && (
                        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded-xs border border-blue-200">
                          Hot
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                        {stock.symbol}
                      </span>
                      <span className="text-[11px] text-slate-400 truncate hidden xs:inline">
                        • {stock.sector}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Share Price & 24h Change */}
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <p className="font-extrabold text-slate-900 text-sm tracking-tight">
                      UGX {stock.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-0.5">
                      {isPositive ? (
                        <span className="inline-flex items-center text-[11px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-100">
                          <TrendingUp className="w-3 h-3 mr-0.5" />
                          +{stock.changePercent24h}%
                        </span>
                      ) : (
                        <span className="inline-flex items-center text-[11px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded-full border border-red-100">
                          <TrendingDown className="w-3 h-3 mr-0.5" />
                          {stock.changePercent24h}%
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="w-7 h-7 rounded-full bg-slate-100 group-hover:bg-blue-100 text-slate-400 group-hover:text-blue-600 flex items-center justify-center transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
