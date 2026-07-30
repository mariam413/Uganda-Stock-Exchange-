import React, { useState } from 'react';
import { useStockContext } from '../context/StockContext';
import { MobileMoneyProvider, Transaction } from '../types';
import { Wallet, ArrowDownLeft, ArrowUpRight, ShieldCheck, CheckCircle2, Phone, AlertCircle, RefreshCw, Smartphone } from 'lucide-react';

export const WalletView: React.FC = () => {
  const { wallet, depositFunds, withdrawFunds, transactions } = useStockContext();

  const [activeTab, setActiveTab] = useState<'DEPOSIT' | 'WITHDRAW' | 'HISTORY'>('DEPOSIT');
  const [provider, setProvider] = useState<MobileMoneyProvider>('MTN');
  const [phoneNumber, setPhoneNumber] = useState<string>(
    provider === 'MTN' ? wallet.mtnPhoneNumber : wallet.airtelPhoneNumber
  );
  const [amountUGX, setAmountUGX] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [ussdPromptVisible, setUssdPromptVisible] = useState<boolean>(false);
  const [ussdPin, setUssdPin] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successTx, setSuccessTx] = useState<Transaction | null>(null);

  // Sync default phone number when provider switches
  const handleProviderChange = (prov: MobileMoneyProvider) => {
    setProvider(prov);
    setPhoneNumber(prov === 'MTN' ? wallet.mtnPhoneNumber : wallet.airtelPhoneNumber);
    setErrorMsg('');
  };

  const handleStartDeposit = () => {
    setErrorMsg('');
    const numericAmount = parseFloat(amountUGX);
    if (!numericAmount || numericAmount < 1000) {
      setErrorMsg('Minimum deposit amount is UGX 1,000');
      return;
    }
    if (!phoneNumber || phoneNumber.length < 10) {
      setErrorMsg('Please enter a valid Ugandan phone number (+256 7XX XXX XXX)');
      return;
    }

    // Trigger realistic USSD prompt
    setUssdPromptVisible(true);
  };

  const handleConfirmUssd = async () => {
    if (ussdPin.length < 4) {
      setErrorMsg('Please enter your 4-digit Mobile Money PIN');
      return;
    }

    setIsProcessing(true);
    setErrorMsg('');

    try {
      const result = await depositFunds(provider, parseFloat(amountUGX), phoneNumber);
      setIsProcessing(false);
      setUssdPromptVisible(false);
      setSuccessTx(result.tx);
      setAmountUGX('');
      setUssdPin('');
    } catch (err) {
      setIsProcessing(false);
      setErrorMsg('Failed to process deposit. Please try again.');
    }
  };

  const handleStartWithdraw = async () => {
    setErrorMsg('');
    const numericAmount = parseFloat(amountUGX);
    if (!numericAmount || numericAmount < 1000) {
      setErrorMsg('Minimum withdrawal amount is UGX 1,000');
      return;
    }
    if (numericAmount > wallet.cashBalanceUGX) {
      setErrorMsg(`Insufficient cash balance. Maximum withdrawable is UGX ${wallet.cashBalanceUGX.toLocaleString()}`);
      return;
    }
    if (!phoneNumber || phoneNumber.length < 10) {
      setErrorMsg('Please enter a valid phone number');
      return;
    }

    setIsProcessing(true);
    const result = await withdrawFunds(provider, numericAmount, phoneNumber);
    setIsProcessing(false);

    if (result.success && result.tx) {
      setSuccessTx(result.tx);
      setAmountUGX('');
    } else {
      setErrorMsg(result.message);
    }
  };

  const walletTxs = transactions.filter(t => t.type === 'DEPOSIT' || t.type === 'WITHDRAW');

  return (
    <div className="w-full space-y-4 pb-10">
      {/* WALLET BALANCE CARD - Clean Minimalism Dark Slate Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 relative overflow-hidden">
        {/* Background Decorative Accent */}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-300">
              USE Trading Wallet
            </span>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800">
            Active • UGX
          </span>
        </div>

        <div>
          <p className="text-xs text-slate-400 font-semibold">Available Cash for Stock Trading</p>
          <p className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">
            UGX {wallet.cashBalanceUGX.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        {/* Quick Action Navigation */}
        <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-slate-800 text-xs font-bold">
          <button
            onClick={() => { setActiveTab('DEPOSIT'); setSuccessTx(null); }}
            className={`py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'DEPOSIT'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300'
            }`}
          >
            <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
            <span>Deposit</span>
          </button>

          <button
            onClick={() => { setActiveTab('WITHDRAW'); setSuccessTx(null); }}
            className={`py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'WITHDRAW'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300'
            }`}
          >
            <ArrowUpRight className="w-4 h-4 text-amber-400" />
            <span>Withdraw</span>
          </button>

          <button
            onClick={() => { setActiveTab('HISTORY'); setSuccessTx(null); }}
            className={`py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'HISTORY'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>History</span>
          </button>
        </div>
      </div>

      {/* DEPOSIT & WITHDRAW FORM SECTION */}
      {(activeTab === 'DEPOSIT' || activeTab === 'WITHDRAW') && (
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-extrabold text-slate-900">
              {activeTab === 'DEPOSIT' ? 'Deposit Funds via Mobile Money' : 'Withdraw Cash to Mobile Money'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Supports MTN Mobile Money & Airtel Money instant transfers
            </p>
          </div>

          {/* Provider Selection Cards */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
              Select Mobile Money Provider
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* MTN Mobile Money */}
              <button
                type="button"
                onClick={() => handleProviderChange('MTN')}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                  provider === 'MTN'
                    ? 'border-yellow-500 bg-yellow-50/60 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-yellow-400 font-black text-black text-xs flex items-center justify-center shadow-xs">
                    MTN
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-900 text-xs">MTN MoMo</p>
                    <p className="text-[10px] text-slate-500">+256 77 / 78 / 76</p>
                  </div>
                </div>
                {provider === 'MTN' && (
                  <div className="w-5 h-5 rounded-full bg-yellow-500 text-black flex items-center justify-center font-bold text-xs">
                    ✓
                  </div>
                )}
              </button>

              {/* Airtel Money */}
              <button
                type="button"
                onClick={() => handleProviderChange('AIRTEL')}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                  provider === 'AIRTEL'
                    ? 'border-red-500 bg-red-50/60 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-red-600 font-black text-white text-xs flex items-center justify-center shadow-xs">
                    airtel
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-900 text-xs">Airtel Money</p>
                    <p className="text-[10px] text-slate-500">+256 70 / 75</p>
                  </div>
                </div>
                {provider === 'AIRTEL' && (
                  <div className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs">
                    ✓
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* Phone Number Input */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Ugandan Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+256 772 123 456"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Amount (UGX)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">
                UGX
              </span>
              <input
                type="number"
                value={amountUGX}
                onChange={(e) => setAmountUGX(e.target.value)}
                placeholder="e.g. 50000"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-base font-extrabold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>

            {/* Quick Amount Pills */}
            <div className="flex items-center gap-2 mt-2 text-xs">
              {[10000, 50000, 100000, 500000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmountUGX(amt.toString())}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 rounded-lg font-bold border border-slate-200 transition-colors"
                >
                  UGX {(amt / 1000).toFixed(0)}k
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-3 rounded-xl border border-red-200 font-semibold">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Action Trigger Button */}
          {activeTab === 'DEPOSIT' ? (
            <button
              onClick={handleStartDeposit}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-base rounded-2xl shadow-md transition-all cursor-pointer active:scale-98"
            >
              Deposit Funds Now
            </button>
          ) : (
            <button
              onClick={handleStartWithdraw}
              disabled={isProcessing}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-base rounded-2xl shadow-md transition-all cursor-pointer active:scale-98 disabled:opacity-50"
            >
              {isProcessing ? 'Processing Withdrawal...' : 'Withdraw Funds to Phone'}
            </button>
          )}

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Encrypted 256-bit Mobile Money Gateway Connection</span>
          </div>
        </div>
      )}

      {/* USSD PUSH PROMPT MODAL SIMULATION */}
      {ussdPromptVisible && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white w-full max-w-sm rounded-3xl p-6 border border-slate-800 shadow-2xl text-center space-y-4 animate-scaleUp">
            <div className="w-12 h-12 rounded-2xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center mx-auto">
              <Smartphone className="w-6 h-6 animate-pulse" />
            </div>

            <div>
              <h4 className="font-extrabold text-lg text-white">USSD Prompt Sent</h4>
              <p className="text-xs text-slate-400 mt-1">
                A payment request for <strong className="text-yellow-400">UGX {Number(amountUGX).toLocaleString()}</strong> was sent to <strong className="text-white">{phoneNumber}</strong>.
              </p>
            </div>

            <div className="bg-slate-800/90 rounded-2xl p-3 border border-slate-700 text-xs text-slate-300">
              <p className="font-mono text-emerald-400 font-bold mb-1">[Mobile Money USSD Prompt]</p>
              <p>"Authorize UGX {Number(amountUGX).toLocaleString()} deposit to Uganda Securities Exchange?"</p>
            </div>

            <div>
              <label className="block text-xs text-slate-400 font-bold uppercase mb-1">
                Enter Mobile Money PIN
              </label>
              <input
                type="password"
                maxLength={4}
                value={ussdPin}
                onChange={(e) => setUssdPin(e.target.value)}
                placeholder="• • • •"
                className="w-full py-2.5 bg-slate-800 border border-slate-700 text-center text-xl font-black text-white tracking-widest rounded-xl focus:ring-2 focus:ring-yellow-500 focus:outline-hidden"
              />
              <p className="text-[10px] text-slate-500 mt-1">Simulated PIN check (Enter 1234 or any 4 digits)</p>
            </div>

            {errorMsg && (
              <p className="text-xs text-red-400 font-semibold">{errorMsg}</p>
            )}

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => setUssdPromptVisible(false)}
                className="py-2.5 bg-slate-800 text-slate-300 font-bold text-xs rounded-xl hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmUssd}
                disabled={isProcessing}
                className="py-2.5 bg-yellow-500 text-slate-950 font-extrabold text-xs rounded-xl hover:bg-yellow-400 disabled:opacity-50"
              >
                {isProcessing ? 'Processing...' : 'Approve Payment'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS TRANSACTION RECEIPT MODAL */}
      {successTx && (
        <div className="bg-emerald-50 rounded-3xl p-5 border border-emerald-200 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h4 className="font-extrabold text-slate-900 text-base">Transaction Successful!</h4>
          <p className="text-xs text-slate-600">
            {successTx.type === 'DEPOSIT'
              ? `UGX ${successTx.amountUGX.toLocaleString()} deposited via ${successTx.provider} Mobile Money.`
              : `UGX ${successTx.amountUGX.toLocaleString()} withdrawn to ${successTx.phoneNumber}.`}
          </p>

          <div className="bg-white rounded-2xl p-3 border border-emerald-100 text-xs text-left space-y-1">
            <p className="flex justify-between text-slate-500">
              <span>Ref Code:</span> <strong className="text-slate-800 font-mono">{successTx.referenceCode}</strong>
            </p>
            <p className="flex justify-between text-slate-500">
              <span>New Cash Balance:</span> <strong className="text-emerald-700 font-black">UGX {wallet.cashBalanceUGX.toLocaleString()}</strong>
            </p>
          </div>

          <button
            onClick={() => setSuccessTx(null)}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-xl shadow-xs"
          >
            Done
          </button>
        </div>
      )}

      {/* RECENT WALLET TRANSACTIONS LIST */}
      {(activeTab === 'HISTORY' || walletTxs.length > 0) && (
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
          <h3 className="font-bold text-slate-900 text-sm">Mobile Money Transactions</h3>
          <div className="space-y-2">
            {walletTxs.map((tx) => (
              <div
                key={tx.id}
                className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold ${
                      tx.type === 'DEPOSIT' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {tx.type === 'DEPOSIT' ? '↓' : '↑'}
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-900">
                      {tx.type === 'DEPOSIT' ? 'Deposit' : 'Withdrawal'} • {tx.provider}
                    </p>
                    <p className="text-[10px] text-slate-400 font-mono">{tx.referenceCode}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p
                    className={`font-black text-xs ${
                      tx.type === 'DEPOSIT' ? 'text-emerald-600' : 'text-slate-900'
                    }`}
                  >
                    {tx.type === 'DEPOSIT' ? '+' : '-'}UGX {tx.amountUGX.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    {new Date(tx.timestamp).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
