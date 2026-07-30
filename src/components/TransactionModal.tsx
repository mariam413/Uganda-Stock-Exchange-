import React, { useState } from 'react';
import { Stock, Transaction } from '../types';
import { useStockContext } from '../context/StockContext';
import { X, ArrowLeft, CheckCircle2, AlertCircle, Shield, Coins, Wallet } from 'lucide-react';

interface TransactionModalProps {
  stock: Stock;
  mode: 'BUY' | 'SELL';
  onClose: () => void;
  onSuccess: (tx: Transaction) => void;
}

export const TransactionModal: React.FC<TransactionModalProps> = ({
  stock,
  mode,
  onClose,
  onSuccess,
}) => {
  const { wallet, buyStock, sellStock, getHoldingForStock } = useStockContext();
  const holding = getHoldingForStock(stock.symbol);

  const [inputMode, setInputMode] = useState<'AMOUNT' | 'SHARES'>('AMOUNT');
  const [inputValue, setInputValue] = useState<string>('');
  const [step, setStep] = useState<'INPUT' | 'CONFIRM' | 'PIN' | 'SUCCESS'>('INPUT');
  const [pin, setPin] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [completedTx, setCompletedTx] = useState<Transaction | null>(null);

  const availableCash = wallet.cashBalanceUGX;
  const ownedShares = holding ? holding.shares : 0;

  // Keypad button click helper
  const handleKeyPress = (val: string) => {
    if (val === 'DEL') {
      setInputValue((prev) => prev.slice(0, -1));
    } else if (val === '.') {
      if (!inputValue.includes('.')) {
        setInputValue((prev) => prev + '.');
      }
    } else {
      setInputValue((prev) => prev + val);
    }
  };

  const handleQuickPreset = (amount: number) => {
    if (inputMode === 'AMOUNT') {
      setInputValue(amount.toString());
    } else {
      const calcShares = Math.floor(amount / stock.price);
      setInputValue(calcShares.toString());
    }
  };

  // Calculations
  const numericInput = parseFloat(inputValue) || 0;
  let estimatedShares = 0;
  let estimatedTotalUGX = 0;

  if (inputMode === 'AMOUNT') {
    estimatedTotalUGX = numericInput;
    estimatedShares = Math.floor(numericInput / stock.price);
  } else {
    estimatedShares = Math.floor(numericInput);
    estimatedTotalUGX = estimatedShares * stock.price;
  }

  // Validations
  const validateAndProceed = () => {
    setErrorMsg('');
    if (numericInput <= 0) {
      setErrorMsg('Please enter a valid amount.');
      return;
    }

    if (mode === 'BUY') {
      if (estimatedShares < 1) {
        setErrorMsg(`Minimum purchase is 1 share (UGX ${stock.price.toLocaleString()}).`);
        return;
      }
      if (estimatedTotalUGX > availableCash) {
        setErrorMsg(`Insufficient cash balance. You need UGX ${estimatedTotalUGX.toLocaleString()} but have UGX ${availableCash.toLocaleString()}.`);
        return;
      }
    } else {
      // SELL
      if (estimatedShares < 1) {
        setErrorMsg('Please enter at least 1 share to sell.');
        return;
      }
      if (estimatedShares > ownedShares) {
        setErrorMsg(`You only own ${ownedShares.toLocaleString()} shares of ${stock.symbol}.`);
        return;
      }
    }

    setStep('CONFIRM');
  };

  const handleAuthorizeTx = () => {
    if (pin.length < 4) {
      setErrorMsg('Please enter your 4-digit security PIN');
      return;
    }

    let result;
    if (mode === 'BUY') {
      result = buyStock(stock, estimatedShares);
    } else {
      result = sellStock(stock, estimatedShares);
    }

    if (!result.success || !result.tx) {
      setErrorMsg(result.message);
      setStep('CONFIRM');
      return;
    }

    setCompletedTx(result.tx);
    setStep('SUCCESS');
    onSuccess(result.tx);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative transition-all">
        {/* Modal Top Navigation Bar */}
        <div className="bg-slate-50 border-b border-slate-100 px-5 py-4 flex items-center justify-between">
          <button
            onClick={() => {
              if (step === 'CONFIRM') setStep('INPUT');
              else if (step === 'PIN') setStep('CONFIRM');
              else onClose();
            }}
            className="w-8 h-8 rounded-full bg-slate-200/70 text-slate-700 hover:bg-slate-300 flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="text-center">
            <h3 className="font-extrabold text-slate-900 text-sm">
              {mode === 'BUY' ? `Buy ${stock.name}` : `Sell ${stock.name}`}
            </h3>
            <p className="text-[11px] text-slate-400 font-medium">
              {stock.symbol} • UGX {stock.price.toFixed(2)} / share
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200/70 text-slate-700 hover:bg-slate-300 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* STEP 1: AMOUNT / SHARES ENTRY PAGE */}
        {step === 'INPUT' && (
          <div className="p-5 space-y-4">
            {/* Cash Available Header */}
            <div className="text-center bg-blue-50 rounded-2xl p-3 border border-blue-100">
              <p className="text-[11px] text-blue-700 font-bold uppercase tracking-wider">
                {mode === 'BUY' ? 'Available Cash Balance' : 'Owned Shares Balance'}
              </p>
              <p className="text-lg font-black text-blue-950 mt-0.5">
                {mode === 'BUY'
                  ? `UGX ${availableCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
                  : `${ownedShares.toLocaleString()} Shares (UGX ${(ownedShares * stock.price).toLocaleString()})`}
              </p>
            </div>

            {/* Mode Selector Toggle: UGX vs Shares */}
            <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => {
                  setInputMode('AMOUNT');
                  setInputValue('');
                }}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  inputMode === 'AMOUNT'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Enter Amount (UGX)
              </button>
              <button
                onClick={() => {
                  setInputMode('SHARES');
                  setInputValue('');
                }}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  inputMode === 'SHARES'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Enter Number of Shares
              </button>
            </div>

            {/* Input Display Box */}
            <div className="border-2 border-blue-500 rounded-2xl p-4 text-center bg-slate-50 shadow-inner">
              <p className="text-xs font-semibold text-slate-400 mb-1">
                {inputMode === 'AMOUNT' ? 'Amount to Spend' : 'Shares to Trade'}
              </p>
              <div className="flex items-center justify-center gap-1 text-3xl font-black text-blue-950 tracking-tight">
                <span>{inputMode === 'AMOUNT' ? 'UGX' : ''}</span>
                <span className="min-h-[40px]">
                  {inputValue ? Number(inputValue).toLocaleString() : '0.00'}
                </span>
              </div>

              {/* Conversion Preview */}
              <div className="mt-2 text-xs font-semibold text-slate-500 bg-white py-1 px-3 rounded-full inline-block border border-slate-200">
                {inputMode === 'AMOUNT' ? (
                  <span>
                    ≈ <strong className="text-blue-700">{estimatedShares.toLocaleString()}</strong> Shares
                  </span>
                ) : (
                  <span>
                    ≈ <strong className="text-blue-700">UGX {estimatedTotalUGX.toLocaleString()}</strong> Total
                  </span>
                )}
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex items-center gap-2 justify-center text-xs font-bold">
              {[20000, 50000, 100000, 500000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => handleQuickPreset(amt)}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 rounded-lg border border-slate-200 transition-colors"
                >
                  UGX {(amt / 1000).toFixed(0)}k
                </button>
              ))}
              {mode === 'SELL' && ownedShares > 0 && (
                <button
                  onClick={() => {
                    setInputMode('SHARES');
                    setInputValue(ownedShares.toString());
                  }}
                  className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-lg border border-blue-200 font-extrabold"
                >
                  MAX
                </button>
              )}
            </div>

            {errorMsg && (
              <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Keypad */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-lg font-bold">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'DEL'].map((btn) => (
                <button
                  key={btn}
                  onClick={() => handleKeyPress(btn)}
                  className="py-3 bg-slate-100 hover:bg-slate-200 active:bg-blue-100 text-slate-800 rounded-xl transition-all shadow-2xs font-extrabold"
                >
                  {btn === 'DEL' ? '⌫' : btn}
                </button>
              ))}
            </div>

            <p className="text-[11px] text-slate-400 text-center leading-snug">
              Order will be executed instantly on the Uganda Securities Exchange (USE) at current market price.
            </p>

            {/* Next Blue Button */}
            <button
              onClick={validateAndProceed}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-base rounded-2xl shadow-md transition-all cursor-pointer active:scale-98"
            >
              Continue to Review
            </button>
          </div>
        )}

        {/* STEP 2: REVIEW ORDER SUMMARY */}
        {step === 'CONFIRM' && (
          <div className="p-5 space-y-4">
            <div className="text-center py-2">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mx-auto mb-2">
                <Coins className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-lg">
                Review {mode === 'BUY' ? 'Purchase' : 'Sale'} Order
              </h4>
              <p className="text-xs text-slate-500">Confirm transaction details before authorizing</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Company</span>
                <span className="font-bold text-slate-900">{stock.name} ({stock.symbol})</span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Order Action</span>
                <span className={`font-bold px-2 py-0.5 rounded-md ${mode === 'BUY' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'}`}>
                  {mode === 'BUY' ? 'BUY SHARES' : 'SELL SHARES'}
                </span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Number of Shares</span>
                <span className="font-extrabold text-slate-900">{estimatedShares.toLocaleString()} Shares</span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Execution Price</span>
                <span className="font-bold text-slate-900">UGX {stock.price.toFixed(2)} / share</span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Commission Fee</span>
                <span className="font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-xs">
                  UGX 0.00 (Zero Fee)
                </span>
              </div>

              <div className="flex justify-between pt-2 text-sm font-black text-slate-900">
                <span>Total {mode === 'BUY' ? 'Debit' : 'Credit'} Amount</span>
                <span className="text-blue-700">UGX {estimatedTotalUGX.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200 flex items-center gap-2 text-xs text-emerald-800 font-semibold">
              <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Instant market settlement with guaranteed execution on USE.</span>
            </div>

            <button
              onClick={() => setStep('PIN')}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-base rounded-2xl shadow-md transition-all cursor-pointer active:scale-98"
            >
              Authorize Transaction
            </button>
          </div>
        )}

        {/* STEP 3: SECURITY PIN AUTHORIZATION */}
        {step === 'PIN' && (
          <div className="p-5 space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mx-auto">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-base">Enter Security PIN</h4>
              <p className="text-xs text-slate-500">Enter your 4-digit PIN to confirm order</p>
            </div>

            {/* PIN Dots */}
            <div className="flex justify-center gap-3 my-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-4 h-4 rounded-full border-2 transition-all ${
                    pin.length > i ? 'bg-blue-600 border-blue-600 scale-110' : 'border-slate-300 bg-slate-100'
                  }`}
                />
              ))}
            </div>

            <p className="text-[11px] text-slate-400">Default test PIN: <strong className="text-slate-700">1234</strong> (or any 4 digits)</p>

            {/* Keypad for PIN */}
            <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'DEL'].map((btn) => (
                <button
                  key={btn}
                  onClick={() => {
                    if (btn === 'DEL') setPin((p) => p.slice(0, -1));
                    else if (btn && pin.length < 4) setPin((p) => p + btn);
                  }}
                  className="py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-extrabold text-base transition-all"
                >
                  {btn === 'DEL' ? '⌫' : btn}
                </button>
              ))}
            </div>

            <button
              onClick={handleAuthorizeTx}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-base rounded-2xl shadow-md transition-all cursor-pointer active:scale-98"
            >
              Confirm Order
            </button>
          </div>
        )}

        {/* STEP 4: SUCCESS RECEIPT SCREEN */}
        {step === 'SUCCESS' && completedTx && (
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="font-black text-xl text-slate-900 tracking-tight">Order Executed!</h3>
              <p className="text-xs text-slate-500 mt-1">
                {mode === 'BUY' ? 'Shares added to your portfolio' : 'Funds credited to your wallet'}
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2 text-xs text-left">
              <div className="flex justify-between">
                <span className="text-slate-400">Reference:</span>
                <span className="font-mono font-bold text-slate-800">{completedTx.referenceCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Stock:</span>
                <span className="font-bold text-slate-800">{stock.name} ({stock.symbol})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Shares:</span>
                <span className="font-bold text-slate-800">{completedTx.shares?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Value:</span>
                <span className="font-black text-blue-700">UGX {completedTx.amountUGX.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm rounded-2xl shadow-md transition-all cursor-pointer"
            >
              Done & Return to Portfolio
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
