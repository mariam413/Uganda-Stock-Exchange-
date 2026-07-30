import React from 'react';
import { Building2, PieChart, Target, Bot, BookOpen, Newspaper, Wallet, History } from 'lucide-react';

export type NavTab = 'MARKETS' | 'PORTFOLIO' | 'GOALS' | 'COACH' | 'ACADEMY' | 'NEWS' | 'WALLET' | 'ACTIVITY';

interface BottomNavProps {
  activeTab: NavTab;
  onChangeTab: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onChangeTab }) => {
  const tabs = [
    { id: 'MARKETS' as NavTab, label: 'Markets', icon: Building2 },
    { id: 'PORTFOLIO' as NavTab, label: 'Portfolio', icon: PieChart },
    { id: 'GOALS' as NavTab, label: 'Goals', icon: Target },
    { id: 'COACH' as NavTab, label: 'AI Coach', icon: Bot, isAi: true },
    { id: 'ACADEMY' as NavTab, label: 'Academy', icon: BookOpen },
    { id: 'NEWS' as NavTab, label: 'AI News', icon: Newspaper, isAi: true },
    { id: 'WALLET' as NavTab, label: 'Wallet', icon: Wallet },
    { id: 'ACTIVITY' as NavTab, label: 'Activity', icon: History },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 py-1.5 px-2 shadow-lg max-w-md mx-auto rounded-t-3xl sm:rounded-none overflow-x-auto no-scrollbar">
      <div className="flex items-center justify-between min-w-max px-1 gap-1 sm:gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onChangeTab(t.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all cursor-pointer ${
                isActive
                  ? 'text-blue-600 font-black scale-105'
                  : 'text-slate-400 hover:text-slate-600 font-medium'
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-all relative ${
                  isActive
                    ? t.isAi
                      ? 'bg-indigo-100 text-indigo-700 shadow-2xs'
                      : 'bg-blue-100 text-blue-700 shadow-2xs'
                    : 'bg-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.isAi && !isActive && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                )}
              </div>
              <span className="text-[9px] tracking-tight mt-0.5 whitespace-nowrap">{t.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
