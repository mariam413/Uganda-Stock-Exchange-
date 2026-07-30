import { InvestmentGoal } from '../types';

export const INITIAL_GOALS: InvestmentGoal[] = [
  {
    id: 'goal-land-1',
    title: 'Land Plot Deposit (Wakiso / Entebbe)',
    category: 'LAND_HOUSING',
    targetAmountUGX: 15000000,
    currentCashAllocatedUGX: 2500000,
    monthlyContributionUGX: 350000,
    targetDate: '2028-06-30',
    assignedHoldings: [
      { symbol: 'MTNU', sharesAllocated: 1500 }, // 1500 shares * 170 = 255,000 UGX stock value
    ],
    iconName: 'Landmark',
    color: 'emerald',
    createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
  },
  {
    id: 'goal-edu-2',
    title: 'Makerere School Fees Fund',
    category: 'EDUCATION',
    targetAmountUGX: 8000000,
    currentCashAllocatedUGX: 1200000,
    monthlyContributionUGX: 200000,
    targetDate: '2029-12-31',
    assignedHoldings: [
      { symbol: 'SBU', sharesAllocated: 3000 }, // 3000 shares * 42 = 126,000 UGX stock value
    ],
    iconName: 'GraduationCap',
    color: 'blue',
    createdAt: new Date(Date.now() - 86400000 * 20).toISOString(),
  },
  {
    id: 'goal-emergency-3',
    title: 'Emergency Rainy Day Fund',
    category: 'EMERGENCY',
    targetAmountUGX: 3000000,
    currentCashAllocatedUGX: 1500000,
    monthlyContributionUGX: 150000,
    targetDate: '2027-03-31',
    assignedHoldings: [],
    iconName: 'ShieldAlert',
    color: 'amber',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
];
