import React, { useState } from 'react';
import { useStockContext } from '../context/StockContext';
import { TransactionType } from '../types';
import { History, ArrowDownLeft, ArrowUpRight, Coins, Wallet, Download, Search } from 'lucide-react';

export const TransactionsHistory: React.FC = () => {
  const { transactions } = useStockContext();
  const [filter, setFilter] = useState<TransactionType | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = transactions.filter((t) => {
    if (filter !== 'ALL' && t.type !== filter) return false;
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      t.referenceCode.toLowerCase().includes(query) ||
      (t.symbol && t.symbol.toLowerCase().includes(query)) ||
      (t.companyName && t.companyName.toLowerCase().includes(query)) ||
      (t.provider && t.provider.toLowerCase().includes(query))
    );
  });

  return (
    <div className="w-full space-y-4 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <History className="w-5 h-5 text-blue-600" />
            <span>Transaction Activity Log</span>
          </h2>
          <p className="text-xs text-slate-500">Official ledger for Mobile Money & USE stock orders</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs font-semibold">
        {['ALL', 'BUY', 'SELL', 'DEPOSIT', 'WITHDRAW'].map((tab) => {
          const isActive = filter === tab;
          return (
            <button
              key={tab}
              onClick={() => setFilter(tab as any)}
              className={`px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {tab === 'ALL' ? 'All Activity' : tab}
            </button>
          );
        })}
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by ref code or symbol (e.g. MOMO, USE-BUY, MTNU)..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
        />
      </div>

      {/* Transactions List */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-slate-400 text-xs">No transactions match your search filter</p>
          </div>
        ) : (
          filtered.map((tx) => {
            let icon = <Coins className="w-4 h-4" />;
            let badgeBg = 'bg-blue-100 text-blue-700';
            let amountText = `UGX ${tx.amountUGX.toLocaleString()}`;
            let title = `${tx.type} ${tx.symbol || ''}`;

            if (tx.type === 'BUY') {
              icon = <Coins className="w-4 h-4" />;
              badgeBg = 'bg-blue-100 text-blue-800';
              title = `Bought ${tx.shares?.toLocaleString()} shares of ${tx.symbol}`;
            } else if (tx.type === 'SELL') {
              icon = <Coins className="w-4 h-4" />;
              badgeBg = 'bg-amber-100 text-amber-800';
              title = `Sold ${tx.shares?.toLocaleString()} shares of ${tx.symbol}`;
            } else if (tx.type === 'DEPOSIT') {
              icon = <ArrowDownLeft className="w-4 h-4" />;
              badgeBg = 'bg-emerald-100 text-emerald-800';
              title = `Mobile Money Deposit (${tx.provider})`;
            } else if (tx.type === 'WITHDRAW') {
              icon = <ArrowUpRight className="w-4 h-4" />;
              badgeBg = 'bg-slate-200 text-slate-800';
              title = `Mobile Money Withdrawal (${tx.provider})`;
            }

            return (
              <div
                key={tx.id}
                className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-2xs flex items-center justify-between text-xs hover:border-blue-200 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl ${badgeBg} flex items-center justify-center shrink-0`}>
                    {icon}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-xs">{title}</h4>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                      Ref: {tx.referenceCode} • {new Date(tx.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p
                    className={`font-black text-xs ${
                      tx.type === 'BUY' || tx.type === 'WITHDRAW'
                        ? 'text-slate-900'
                        : 'text-emerald-600'
                    }`}
                  >
                    {tx.type === 'BUY' || tx.type === 'WITHDRAW' ? '-' : '+'}
                    {amountText}
                  </p>
                  <span className="inline-block text-[9px] font-extrabold uppercase text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-xs border border-emerald-100 mt-0.5">
                    {tx.status}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
