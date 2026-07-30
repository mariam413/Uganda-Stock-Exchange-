import React, { useState } from 'react';
import { useStockContext } from '../context/StockContext';
import { GoalCategory, InvestmentGoal } from '../types';
import { Target, Plus, Landmark, GraduationCap, ShieldAlert, HeartHandshake, Sparkles, TrendingUp, CheckCircle2, Wallet, Layers, Trash2 } from 'lucide-react';

export const GoalsView: React.FC = () => {
  const { goals, addGoal, deleteGoal, allocateCashToGoal, assignSharesToGoal, wallet, holdings, stocks } = useStockContext();

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedGoalForAction, setSelectedGoalForAction] = useState<InvestmentGoal | null>(null);
  const [actionType, setActionType] = useState<'DEPOSIT_CASH' | 'ASSIGN_SHARES' | null>(null);

  // New Goal Form Inputs
  const [newTitle, setNewTitle] = useState<string>('');
  const [newCategory, setNewCategory] = useState<GoalCategory>('LAND_HOUSING');
  const [newTargetUGX, setNewTargetUGX] = useState<string>('10000000');
  const [newTargetDate, setNewTargetDate] = useState<string>('2028-12-31');

  // Allocation Inputs
  const [cashToAllocateInput, setCashToAllocateInput] = useState<string>('100000');
  const [stockSymbolToAssign, setStockSymbolToAssign] = useState<string>('MTNU');
  const [sharesToAssignInput, setSharesToAssignInput] = useState<string>('500');

  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const getCategoryIcon = (category: GoalCategory) => {
    switch (category) {
      case 'LAND_HOUSING':
        return Landmark;
      case 'EDUCATION':
        return GraduationCap;
      case 'EMERGENCY':
        return ShieldAlert;
      case 'RETIREMENT':
        return HeartHandshake;
      default:
        return Target;
    }
  };

  // Calculate total Goal Value = Allocated Cash + Market Value of Assigned Holdings
  const calculateGoalTotalValue = (goal: InvestmentGoal) => {
    let totalStockValue = 0;
    goal.assignedHoldings.forEach((ah) => {
      const stock = stocks.find((s) => s.symbol.toLowerCase() === ah.symbol.toLowerCase());
      const price = stock ? stock.price : 0;
      totalStockValue += ah.sharesAllocated * price;
    });
    return goal.currentCashAllocatedUGX + totalStockValue;
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const targetAmt = parseFloat(newTargetUGX);
    if (!newTitle.trim() || isNaN(targetAmt) || targetAmt <= 0) return;

    // Calculate recommended monthly contribution assuming ~12% compounding growth
    const monthsLeft = Math.max(1, Math.round((new Date(newTargetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30)));
    const monthlyNeeded = Math.round(targetAmt / monthsLeft);

    addGoal({
      title: newTitle,
      category: newCategory,
      targetAmountUGX: targetAmt,
      currentCashAllocatedUGX: 0,
      monthlyContributionUGX: monthlyNeeded,
      targetDate: newTargetDate,
      assignedHoldings: [],
      iconName: newCategory === 'LAND_HOUSING' ? 'Landmark' : newCategory === 'EDUCATION' ? 'GraduationCap' : 'Target',
      color: newCategory === 'LAND_HOUSING' ? 'emerald' : newCategory === 'EDUCATION' ? 'blue' : 'amber',
    });

    setNewTitle('');
    setIsModalOpen(false);
  };

  const handleAllocateCashSubmit = () => {
    if (!selectedGoalForAction) return;
    const amount = parseFloat(cashToAllocateInput);
    const result = allocateCashToGoal(selectedGoalForAction.id, amount);

    setFeedbackMsg({
      type: result.success ? 'success' : 'error',
      text: result.message,
    });

    if (result.success) {
      setTimeout(() => {
        setSelectedGoalForAction(null);
        setActionType(null);
        setFeedbackMsg(null);
      }, 1500);
    }
  };

  const handleAssignSharesSubmit = () => {
    if (!selectedGoalForAction) return;
    const shares = parseInt(sharesToAssignInput, 10);
    const result = assignSharesToGoal(selectedGoalForAction.id, stockSymbolToAssign, shares);

    setFeedbackMsg({
      type: result.success ? 'success' : 'error',
      text: result.message,
    });

    if (result.success) {
      setTimeout(() => {
        setSelectedGoalForAction(null);
        setActionType(null);
        setFeedbackMsg(null);
      }, 1500);
    }
  };

  const grandTotalSavedAcrossGoals = goals.reduce((acc, g) => acc + calculateGoalTotalValue(g), 0);
  const grandTotalTargetAcrossGoals = goals.reduce((acc, g) => acc + g.targetAmountUGX, 0);

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-5 shadow-lg border border-emerald-800/80">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-600 rounded-2xl">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-black text-white tracking-tight">Goal-Based Wealth Builder</h2>
            </div>
            <p className="text-xs text-emerald-200 mt-1 max-w-lg">
              Save systematically for major life milestones: Land in Kampala, School Fees, Emergency Funds, or Retirement using dedicated USE stock allocations & cash reserves.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-4 py-2.5 rounded-2xl transition-all cursor-pointer flex items-center gap-1.5 shadow-md shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Create Financial Goal</span>
          </button>
        </div>

        {/* Aggregate Goal Tracker Pill */}
        <div className="mt-4 pt-3 border-t border-emerald-800/60 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            <span className="text-emerald-300 font-medium">Total Saved Across Goals: </span>
            <span className="font-extrabold text-white text-sm">
              UGX {grandTotalSavedAcrossGoals.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-emerald-300 font-medium">Total Target: </span>
            <span className="font-extrabold text-white text-sm">
              UGX {grandTotalTargetAcrossGoals.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {goals.map((goal) => {
          const IconComp = getCategoryIcon(goal.category);
          const totalVal = calculateGoalTotalValue(goal);
          const percent = Math.min(100, Math.round((totalVal / goal.targetAmountUGX) * 100));

          return (
            <div
              key={goal.id}
              className="bg-white rounded-3xl p-4 border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm">{goal.title}</h3>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase">{goal.category.replace('_', ' & ')}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteGoal(goal.id)}
                    className="p-1.5 text-slate-300 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
                    title="Delete Goal"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">UGX {totalVal.toLocaleString()}</span>
                    <span className="text-slate-500">Target: UGX {goal.targetAmountUGX.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-100">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium pt-0.5">
                    <span>{percent}% Achieved</span>
                    <span>Target Date: {goal.targetDate}</span>
                  </div>
                </div>

                {/* Assigned Holdings Breakdown */}
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-slate-700">
                    <span className="flex items-center gap-1">
                      <Wallet className="w-3.5 h-3.5 text-blue-600" /> Cash Savings:
                    </span>
                    <span>UGX {goal.currentCashAllocatedUGX.toLocaleString()}</span>
                  </div>

                  {goal.assignedHoldings.length > 0 && (
                    <div className="pt-1.5 border-t border-slate-200/60 space-y-1">
                      <p className="text-[10px] uppercase font-bold text-slate-400">Assigned USE Shares:</p>
                      {goal.assignedHoldings.map((ah, idx) => {
                        const st = stocks.find((s) => s.symbol === ah.symbol);
                        const val = ah.sharesAllocated * (st?.price || 0);
                        return (
                          <div key={idx} className="flex items-center justify-between text-[11px] text-slate-600">
                            <span>
                              {ah.sharesAllocated.toLocaleString()} shs of <strong className="text-slate-800">{ah.symbol}</strong>
                            </span>
                            <span className="font-bold text-slate-900">UGX {val.toLocaleString()}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedGoalForAction(goal);
                    setActionType('DEPOSIT_CASH');
                    setFeedbackMsg(null);
                  }}
                  className="flex-1 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200 transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Save Cash
                </button>
                <button
                  onClick={() => {
                    setSelectedGoalForAction(goal);
                    setActionType('ASSIGN_SHARES');
                    setFeedbackMsg(null);
                  }}
                  className="flex-1 py-2 bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold rounded-xl border border-blue-200 transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <Layers className="w-3.5 h-3.5" /> Assign Stock
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Create Goal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-600" /> Create New Financial Goal
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateGoal} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Goal Name</label>
                <input
                  type="text"
                  placeholder="e.g. Wakiso Land Plot Deposit, Makerere Fees"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Goal Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as GoalCategory)}
                  className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
                >
                  <option value="LAND_HOUSING">Land & Housing in Uganda</option>
                  <option value="EDUCATION">School / University Fees</option>
                  <option value="EMERGENCY">Rainy Day Emergency Fund</option>
                  <option value="RETIREMENT">Retirement & Wealth Growth</option>
                  <option value="CUSTOM">Custom Personal Goal</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Target Amount (UGX)</label>
                <input
                  type="number"
                  value={newTargetUGX}
                  onChange={(e) => setNewTargetUGX(e.target.value)}
                  required
                  min="100000"
                  step="100000"
                  className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-bold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Target Completion Date</label>
                <input
                  type="date"
                  value={newTargetDate}
                  onChange={(e) => setNewTargetDate(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-sm"
                >
                  Create Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Save Cash or Assign Shares */}
      {selectedGoalForAction && actionType && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-sm text-slate-900">
                {actionType === 'DEPOSIT_CASH' ? 'Allocate Cash to Goal' : 'Assign Stock Shares to Goal'}
              </h3>
              <button
                onClick={() => {
                  setSelectedGoalForAction(null);
                  setActionType(null);
                }}
                className="text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Target Goal: <strong className="text-slate-900">{selectedGoalForAction.title}</strong>
            </p>

            {feedbackMsg && (
              <div
                className={`p-3 rounded-2xl text-xs font-semibold ${
                  feedbackMsg.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                {feedbackMsg.text}
              </div>
            )}

            {actionType === 'DEPOSIT_CASH' ? (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Amount to Deposit (UGX)
                  </label>
                  <input
                    type="number"
                    value={cashToAllocateInput}
                    onChange={(e) => setCashToAllocateInput(e.target.value)}
                    step="10000"
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-bold"
                  />
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    Available Wallet Cash: UGX {wallet.cashBalanceUGX.toLocaleString()}
                  </span>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    onClick={handleAllocateCashSubmit}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl"
                  >
                    Confirm Allocation
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Select Owned USE Stock</label>
                  <select
                    value={stockSymbolToAssign}
                    onChange={(e) => setStockSymbolToAssign(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-bold"
                  >
                    {holdings.map((h) => (
                      <option key={h.symbol} value={h.symbol}>
                        {h.symbol} ({h.shares.toLocaleString()} shares owned)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Number of Shares to Assign</label>
                  <input
                    type="number"
                    value={sharesToAssignInput}
                    onChange={(e) => setSharesToAssignInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-bold"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    onClick={handleAssignSharesSubmit}
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl"
                  >
                    Assign Shares
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
