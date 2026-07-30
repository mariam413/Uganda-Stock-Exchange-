import React, { useState, useRef, useEffect } from 'react';
import { useStockContext } from '../context/StockContext';
import { Bot, User, Send, Sparkles, TrendingUp, HelpCircle, ShieldCheck, Coins, RefreshCw } from 'lucide-react';

interface AICoachViewProps {
  initialPrompt?: string;
}

export const AICoachView: React.FC<AICoachViewProps> = ({ initialPrompt }) => {
  const { coachMessages, sendCoachMessage, isCoachThinking, wallet, holdings, stocks } = useStockContext();
  const [inputText, setInputText] = useState<string>(initialPrompt || '');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [coachMessages, isCoachThinking]);

  useEffect(() => {
    if (initialPrompt) {
      handleSend(initialPrompt);
    }
  }, [initialPrompt]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || isCoachThinking) return;

    setInputText('');
    await sendCoachMessage(query);
  };

  const sampleQuestions = [
    'Should I invest in MTN Uganda or Airtel Uganda right now?',
    'How do stock dividends work on the Uganda Securities Exchange?',
    'What is the 15% dividend withholding tax in Uganda?',
    'How do I split UGX 1,000,000 across USE banking and telecom stocks?',
    'Explain Stanbic Bank Uganda’s price-to-earnings ratio and yield.',
  ];

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
      {/* Header Bar */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-base text-white">SenteAI Investment Coach</h2>
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Gemini 3.6 Powered
              </span>
            </div>
            <p className="text-xs text-slate-400">Uganda Securities Exchange & Financial Planning Guide</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
          <Coins className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-slate-300">Wallet: UGX {wallet.cashBalanceUGX.toLocaleString()}</span>
        </div>
      </div>

      {/* Suggested Quick Question Chips */}
      <div className="bg-slate-950/60 p-3 border-b border-slate-800/80 overflow-x-auto no-scrollbar flex items-center gap-2">
        <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1 shrink-0 pl-1">
          <Sparkles className="w-3 h-3 text-blue-400" /> Ask SenteAI:
        </span>
        {sampleQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            disabled={isCoachThinking}
            className="text-xs whitespace-nowrap bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white px-3 py-1.5 rounded-full border border-slate-700/80 transition-all cursor-pointer disabled:opacity-50 shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages Feed Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar min-h-[360px] max-h-[500px] bg-slate-950/40">
        {coachMessages.map((msg) => {
          const isUser = msg.sender === 'USER';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0 mt-0.5 shadow-sm ${
                  isUser ? 'bg-blue-600' : 'bg-indigo-600'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-sm leading-relaxed shadow-xs ${
                  isUser
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-slate-800 text-slate-100 border border-slate-700/80 rounded-tl-none'
                }`}
              >
                {/* Formatted Text rendering */}
                <div className="whitespace-pre-line space-y-1">
                  {msg.text.split('\n').map((line, i) => {
                    if (line.startsWith('### ') || line.startsWith('## ')) {
                      return (
                        <h4 key={i} className="font-bold text-blue-300 mt-2 mb-1">
                          {line.replace(/^#+\s*/, '')}
                        </h4>
                      );
                    }
                    if (line.startsWith('- ') || line.startsWith('* ')) {
                      return (
                        <li key={i} className="ml-3 list-disc text-slate-200">
                          {line.substring(2)}
                        </li>
                      );
                    }
                    return <p key={i}>{line}</p>;
                  })}
                </div>

                <div className="mt-2 pt-1 border-t border-slate-700/50 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  {!isUser && (
                    <span className="flex items-center gap-1 text-blue-400 font-medium">
                      <ShieldCheck className="w-3 h-3" /> USE Verified Advice
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Thinking Spinner */}
        {isCoachThinking && (
          <div className="flex items-center gap-3 text-slate-400 text-sm italic py-2 px-3 bg-slate-800/40 rounded-xl border border-slate-800 w-fit">
            <RefreshCw className="w-4 h-4 animate-spin text-blue-400" />
            <span>SenteAI is analyzing USE market data & dividend yields...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="p-3 bg-slate-900 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask about USE stocks, dividends, MoMo investing, tax..."
            disabled={isCoachThinking}
            className="flex-1 bg-slate-950 text-white text-sm px-4 py-3 rounded-xl border border-slate-700 focus:outline-none focus:border-blue-500 placeholder-slate-500"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isCoachThinking}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold p-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center shrink-0 shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
