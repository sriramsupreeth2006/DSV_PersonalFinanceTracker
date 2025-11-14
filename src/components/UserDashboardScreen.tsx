import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, PieChart, Target, Brain, Eye, EyeOff, Settings, Bell, User, Plus, Minus } from 'lucide-react';
import { BaptCoinMascot } from './BaptCoinMascot';
import { LineChart, Line, AreaChart, Area, PieChart as RechartsChart, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';

interface UserDashboardScreenProps {
  onNavigateToPlanning: (income: number, savings: number) => void;
  onNavigateToInvesting: (profile: any) => void;
  onNavigateToSpending: () => void;
  userEmail: string;
  userName: string;
}

interface PortfolioItem {
  name: string;
  value: number;
  change: number;
  percentage: number;
  color: string;
}

interface FinancialGoal {
  id: string;
  title: string;
  target: number;
  current: number;
  deadline: string;
  color: string;
}

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
}

const mockPortfolioData: PortfolioItem[] = [
  { name: 'Stocks', value: 45000, change: 12.5, percentage: 60, color: '#00f5ff' },
  { name: 'Bonds', value: 15000, change: -2.3, percentage: 20, color: '#8b5cf6' },
  { name: 'Crypto', value: 7500, change: 25.8, percentage: 10, color: '#ffd700' },
  { name: 'Real Estate', value: 7500, change: 8.2, percentage: 10, color: '#ff6b6b' },
];

const mockGoals: FinancialGoal[] = [
  { id: '1', title: 'Emergency Fund', target: 50000, current: 32000, deadline: '2025-12-31', color: '#00f5ff' },
  { id: '2', title: 'Home Down Payment', target: 200000, current: 75000, deadline: '2026-06-30', color: '#8b5cf6' },
  { id: '3', title: 'Retirement', target: 1000000, current: 125000, deadline: '2055-12-31', color: '#ffd700' },
];

const mockTransactions: Transaction[] = [
  { id: '1', description: 'Salary Deposit', amount: 8500, type: 'income', category: 'Salary', date: '2025-01-15' },
  { id: '2', description: 'Grocery Shopping', amount: -450, type: 'expense', category: 'Food', date: '2025-01-14' },
  { id: '3', description: 'Investment Return', amount: 1200, type: 'income', category: 'Investment', date: '2025-01-13' },
  { id: '4', description: 'Utility Bills', amount: -320, type: 'expense', category: 'Utilities', date: '2025-01-12' },
  { id: '5', description: 'Coffee Subscription', amount: -29.99, type: 'expense', category: 'Subscriptions', date: '2025-01-11' },
];

const mockPerformanceData = [
  { month: 'Jul', value: 65000 },
  { month: 'Aug', value: 68500 },
  { month: 'Sep', value: 71200 },
  { month: 'Oct', value: 69800 },
  { month: 'Nov', value: 73500 },
  { month: 'Dec', value: 75000 },
  { month: 'Jan', value: 78200 },
];

const aiInsights = [
  "💡 Your portfolio is performing 15% better than market average",
  "🎯 You're on track to reach your emergency fund goal 3 months early",
  "📈 Consider rebalancing - your crypto allocation is above target",
  "💰 Your spending on subscriptions increased 23% this month",
];

export function UserDashboardScreen({ 
  onNavigateToPlanning, 
  onNavigateToInvesting, 
  onNavigateToSpending,
  userEmail,
  userName 
}: UserDashboardScreenProps) {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState<'portfolio' | 'goals' | 'spending'>('portfolio');
  const [currentInsight, setCurrentInsight] = useState(0);

  const totalBalance = 75000;
  const monthlyIncome = 8500;
  const monthlyExpenses = 3200;
  const totalInvestments = 75000;
  const totalGrowth = 8.5;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentInsight((prev) => (prev + 1) % aiInsights.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handlePlanningClick = () => {
    onNavigateToPlanning(monthlyIncome, totalBalance);
  };

  const handleInvestingClick = () => {
    onNavigateToInvesting({
      monthlyIncome,
      currentSavings: totalBalance,
      riskTolerance: 'moderate',
      investmentGoals: ['retirement', 'growth']
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--dark-bg)] via-[var(--dark-card)] to-[var(--dark-bg)] text-white overflow-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[var(--dark-bg)]/90 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] flex items-center justify-center">
              <User className="h-6 w-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-bold">{userName || 'Alex Johnson'}</h1>
              <p className="text-sm text-gray-400">{userEmail}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Bell className="h-5 w-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Settings className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Balance Overview */}
      <div className="p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[var(--neon-turquoise)]/20 to-[var(--neon-purple)]/20 rounded-3xl p-6 border border-white/10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-turquoise)]/5 to-[var(--neon-purple)]/5 animate-pulse" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg text-gray-300">Total Balance</h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setBalanceVisible(!balanceVisible)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                {balanceVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </motion.button>
            </div>
            <div className="flex items-center gap-4 mb-6">
              {balanceVisible ? (
                <h1 className="text-4xl font-bold text-transparent bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] bg-clip-text">
                  ${totalBalance.toLocaleString()}
                </h1>
              ) : (
                <h1 className="text-4xl font-bold text-white">••••••</h1>
              )}
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-500/20 text-green-400">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">+{totalGrowth}%</span>
              </div>
            </div>
            
            {/* Mini Performance Chart */}
            <div className="h-16">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockPerformanceData.slice(-4)}>
                  <defs>
                    <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--neon-turquoise)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--neon-turquoise)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="var(--neon-turquoise)" 
                    fillOpacity={1} 
                    fill="url(#balanceGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[var(--dark-card)] rounded-2xl p-4 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Monthly Income</p>
                <p className="text-lg font-bold text-green-400">${monthlyIncome.toLocaleString()}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[var(--dark-card)] rounded-2xl p-4 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                <TrendingDown className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Monthly Expenses</p>
                <p className="text-lg font-bold text-red-400">${monthlyExpenses.toLocaleString()}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-gradient-to-r from-[var(--neon-gold)]/20 to-[var(--neon-turquoise)]/20 rounded-2xl p-4 border border-white/10"
        >
          <div className="flex items-center gap-3 mb-3">
            <BaptCoinMascot className="w-8 h-8" />
            <h3 className="font-bold text-[var(--neon-gold)]">bapt Coin Insights</h3>
          </div>
          <motion.p
            key={currentInsight}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-sm text-gray-300"
          >
            {aiInsights[currentInsight]}
          </motion.p>
        </motion.div>

        {/* Metric Tabs */}
        <div className="mt-8">
          <div className="flex bg-[var(--dark-card)] rounded-2xl p-1 border border-white/10">
            {(['portfolio', 'goals', 'spending'] as const).map((metric) => (
              <motion.button
                key={metric}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedMetric(metric)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  selectedMetric === metric
                    ? 'bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {metric.charAt(0).toUpperCase() + metric.slice(1)}
              </motion.button>
            ))}
          </div>

          {/* Metric Content */}
          <motion.div
            key={selectedMetric}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            {selectedMetric === 'portfolio' && (
              <div className="space-y-4">
                <div className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10">
                  <h3 className="text-lg font-bold mb-4">Portfolio Distribution</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsChart data={mockPortfolioData}>
                        {mockPortfolioData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </RechartsChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                {mockPortfolioData.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[var(--dark-card)] rounded-2xl p-4 border border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-400">{item.percentage}% of portfolio</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${item.value.toLocaleString()}</p>
                        <div className={`flex items-center gap-1 text-sm ${
                          item.change >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {item.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          <span>{item.change >= 0 ? '+' : ''}{item.change}%</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {selectedMetric === 'goals' && (
              <div className="space-y-4">
                {mockGoals.map((goal, index) => (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold">{goal.title}</h3>
                      <span className="text-sm text-gray-400">Due: {new Date(goal.deadline).toLocaleDateString()}</span>
                    </div>
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-2">
                        <span>${goal.current.toLocaleString()}</span>
                        <span>${goal.target.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(goal.current / goal.target) * 100}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                          className="h-3 rounded-full"
                          style={{ backgroundColor: goal.color }}
                        />
                      </div>
                    </div>
                    <p className="text-sm text-gray-400">
                      {Math.round((goal.current / goal.target) * 100)}% complete
                    </p>
                  </motion.div>
                ))}
              </div>
            )}

            {selectedMetric === 'spending' && (
              <div className="space-y-4">
                <div className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10">
                  <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
                  <div className="space-y-3">
                    {mockTransactions.slice(0, 5).map((transaction, index) => (
                      <motion.div
                        key={transaction.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between py-3 border-b border-white/10 last:border-b-0"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            transaction.type === 'income' ? 'bg-green-500/20' : 'bg-red-500/20'
                          }`}>
                            {transaction.type === 'income' ? (
                              <Plus className={`h-5 w-5 text-green-400`} />
                            ) : (
                              <Minus className={`h-5 w-5 text-red-400`} />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{transaction.description}</p>
                            <p className="text-sm text-gray-400">{transaction.category}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-bold ${
                            transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {transaction.type === 'income' ? '+' : ''}${Math.abs(transaction.amount).toLocaleString()}
                          </p>
                          <p className="text-sm text-gray-400">{new Date(transaction.date).toLocaleDateString()}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 space-y-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePlanningClick}
            className="w-full bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] text-black font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-3 shadow-lg hover:shadow-[var(--neon-turquoise)]/25 transition-all"
          >
            <Brain className="h-6 w-6" />
            AI Financial Planning
          </motion.button>

          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleInvestingClick}
              className="bg-[var(--dark-card)] border border-[var(--neon-purple)] text-white font-medium py-4 px-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-[var(--neon-purple)]/10 transition-all"
            >
              <PieChart className="h-5 w-5" />
              Invest
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNavigateToSpending}
              className="bg-[var(--dark-card)] border border-[var(--neon-gold)] text-white font-medium py-4 px-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-[var(--neon-gold)]/10 transition-all"
            >
              <Target className="h-5 w-5" />
              Analytics
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}