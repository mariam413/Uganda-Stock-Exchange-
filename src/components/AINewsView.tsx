import React, { useState } from 'react';
import { useStockContext } from '../context/StockContext';
import { NewsArticle } from '../types';
import { Newspaper, Sparkles, TrendingUp, TrendingDown, Minus, Clock, ExternalLink, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';

export const AINewsView: React.FC = () => {
  const { newsArticles, summarizeNewsArticle, isSummarizingNews } = useStockContext();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [expandedArticleId, setExpandedArticleId] = useState<string | null>(null);

  const categories = [
    { id: 'ALL', label: 'All News' },
    { id: 'DIVIDENDS', label: 'Dividends & Earnings' },
    { id: 'STOCKS', label: 'USE Equities' },
    { id: 'ECONOMY', label: 'Bank of Uganda & Economy' },
    { id: 'REGULATION', label: 'CMA Regulations' },
  ];

  const filtered = newsArticles.filter(
    (a) => selectedCategory === 'ALL' || a.category === selectedCategory
  );

  const handleSummarize = async (e: React.MouseEvent, articleId: string) => {
    e.stopPropagation();
    await summarizeNewsArticle(articleId);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white rounded-3xl p-5 shadow-lg border border-indigo-800/60">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-600 rounded-2xl shadow-sm">
            <Newspaper className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-white tracking-tight">AI News & Market Intelligence</h2>
              <span className="bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-blue-400" /> Powered by Gemini
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Ugandan market headlines simplified into actionable investor insights, key takeaways, and price impact forecasts.
            </p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* News Feed */}
      <div className="space-y-3">
        {filtered.map((article) => {
          const isExpanded = expandedArticleId === article.id;
          const isSummarizing = isSummarizingNews[article.id];
          const hasAiSummary = !!article.aiSummary;

          return (
            <div
              key={article.id}
              className="bg-white rounded-3xl p-4 border border-slate-200 shadow-2xs hover:shadow-md transition-all space-y-3"
            >
              {/* Meta row */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-100">
                    {article.source}
                  </span>
                  <span className="text-slate-400 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {article.publishedAt}
                  </span>
                </div>

                {article.relatedSymbol && (
                  <span className="font-black text-[11px] bg-slate-900 text-amber-400 px-2.5 py-0.5 rounded-lg">
                    ${article.relatedSymbol}
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="font-black text-slate-900 text-base leading-snug">{article.title}</h3>

              {/* Snippet */}
              <p className="text-xs text-slate-600 leading-relaxed">{article.summarySnippet}</p>

              {/* Gemini AI Summary Box */}
              {hasAiSummary ? (
                <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-slate-50 rounded-2xl p-4 border border-blue-200/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-blue-900 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-blue-600" /> SenteAI Key Investor Takeaways
                    </span>

                    {article.aiSummary?.marketImpact === 'POSITIVE' ? (
                      <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-emerald-600" /> Positive Impact
                      </span>
                    ) : article.aiSummary?.marketImpact === 'NEGATIVE' ? (
                      <span className="bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <TrendingDown className="w-3 h-3 text-rose-600" /> Negative Impact
                      </span>
                    ) : (
                      <span className="bg-slate-200 text-slate-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <Minus className="w-3 h-3" /> Neutral Outlook
                      </span>
                    )}
                  </div>

                  {/* ELI5 Summary */}
                  <div className="p-2.5 bg-white/90 rounded-xl text-xs text-slate-800 border border-blue-100 italic">
                    <span className="font-bold text-blue-700 not-italic">ELI5 (Simple English): </span>
                    {article.aiSummary?.simplifiedExplanation}
                  </div>

                  {/* Key Bullet Takeaways */}
                  <ul className="space-y-1 text-xs text-slate-700 pl-1">
                    {article.aiSummary?.keyTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                /* AI Summary Trigger Button */
                <div className="pt-1">
                  <button
                    onClick={(e) => handleSummarize(e, article.id)}
                    disabled={isSummarizing}
                    className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
                  >
                    {isSummarizing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Generating AI Summary...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Summarize with Gemini AI</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Expand Full Content Toggle */}
              <div className="pt-1 flex items-center justify-between text-xs font-bold text-blue-600">
                <button
                  onClick={() => setExpandedArticleId(isExpanded ? null : article.id)}
                  className="flex items-center gap-1 hover:text-blue-800 cursor-pointer"
                >
                  <span>{isExpanded ? 'Hide Full Article' : 'Read Full Article Body'}</span>
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Expanded Article Body */}
              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-700 whitespace-pre-line leading-relaxed bg-slate-50 p-4 rounded-2xl">
                  {article.fullContent}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
