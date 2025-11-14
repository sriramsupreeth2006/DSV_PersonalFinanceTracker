import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, TrendingUp, TrendingDown, PieChart, BarChart3, Target, Brain, DollarSign, Calendar, ShoppingCart, Car, Home, Utensils, Gamepad2, CreditCard, AlertCircle, CheckCircle, Lightbulb, Filter, Search, Plus, Minus, Eye, EyeOff } from 'lucide-react';
import { BaptCoinMascot } from './BaptCoinMascot';
import { LineChart, Line, AreaChart, Area, PieChart as RechartsChart, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar, RadialBarChart, RadialBar } from 'recharts';

interface SmartSpendingScreenProps {
  onBack: () => void;
}

interface SpendingCategory {
  name: string;
  amount: number;
  budget: number;
  color: string;
  icon: React.ReactNode;
  transactions: number;
  trend: number;
}

interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  type: 'expense' | 'income';
  merchant: string;
  location?: string;
  recurring?: boolean;
}

interface SpendingInsight {
  type: 'warning' | 'success' | 'info';
  title: string;
  description: string;
  action?: string;
  savings?: number;
}

interface BudgetGoal {
  category: string;
  current: number;
  target: number;
  timeframe: string;
  status: 'on-track' | 'over-budget' | 'under-budget';
}

const spendingCategories: SpendingCategory[] = [
  {
    name: 'Food & Dining',
    amount: 850,
    budget: 800,
    color: '#f59e0b',
    icon: <Utensils className="h-5 w-5" />,
    transactions: 24,
    trend: 12.5
  },
  {
    name: 'Transportation',
    amount: 420,
    budget: 500,
    color: '#3b82f6',
    icon: <Car className="h-5 w-5" />,
    transactions: 15,
    trend: -8.2
  },
  {
    name: 'Shopping',
    amount: 650,
    budget: 600,
    color: '#8b5cf6',
    icon: <ShoppingCart className="h-5 w-5" />,
    transactions: 18,
    trend: 25.8
  },
  {
    name: 'Housing',
    amount: 1800,
    budget: 1800,
    color: '#10b981',
    icon: <Home className="h-5 w-5" />,
    transactions: 3,
    trend: 0
  },
  {
    name: 'Entertainment',
    amount: 320,
    budget: 400,
    color: '#ef4444',
    icon: <Gamepad2 className="h-5 w-5" />,
    transactions: 12,
    trend: -15.3
  }
];

const mockTransactions: Transaction[] = [
  {
    id: '1',
    description: 'Starbucks Coffee',
    amount: 15.50,
    category: 'Food & Dining',
    date: '2025-01-15',
    type: 'expense',
    merchant: 'Starbucks',
    location: 'Downtown',
    recurring: true
  },
  {
    id: '2',
    description: 'Uber Ride',
    amount: 28.75,
    category: 'Transportation',
    date: '2025-01-15',
    type: 'expense',
    merchant: 'Uber',
    location: 'City Center'
  },
  {
    id: '3',
    description: 'Amazon Purchase',
    amount: 89.99,
    category: 'Shopping',
    date: '2025-01-14',
    type: 'expense',
    merchant: 'Amazon',
    recurring: false
  },
  {
    id: '4',
    description: 'Netflix Subscription',
    amount: 15.99,
    category: 'Entertainment',
    date: '2025-01-14',
    type: 'expense',
    merchant: 'Netflix',
    recurring: true
  },
  {
    id: '5',
    description: 'Freelance Payment',
    amount: 1200.00,
    category: 'Income',
    date: '2025-01-13',
    type: 'income',
    merchant: 'Client Corp'
  },
  {
    id: '6',
    description: 'Grocery Store',
    amount: 125.80,
    category: 'Food & Dining',
    date: '2025-01-12',
    type: 'expense',
    merchant: 'Whole Foods',
    location: 'Uptown'
  }
];

const spendingTrends = [
  { month: 'Jul', amount: 2800 },
  { month: 'Aug', amount: 3200 },
  { month: 'Sep', amount: 2950 },
  { month: 'Oct', amount: 3400 },
  { month: 'Nov', amount: 3100 },
  { month: 'Dec', amount: 3650 },
  { month: 'Jan', amount: 3040 }
];

const dailySpending = [
  { day: 'Mon', amount: 120 },
  { day: 'Tue', amount: 85 },
  { day: 'Wed', amount: 156 },
  { day: 'Thu', amount: 203 },
  { day: 'Fri', amount: 178 },
  { day: 'Sat', amount: 245 },
  { day: 'Sun', amount: 134 }
];

const aiInsights: SpendingInsight[] = [
  {
    type: 'warning',
    title: 'Food Spending Alert',
    description: 'You\'ve exceeded your dining budget by $50 this month',
    action: 'Set meal prep reminders',
    savings: 150
  },
  {
    type: 'success',
    title: 'Transportation Savings',
    description: 'Great job! You saved $80 on transport this month',
    savings: 80
  },
  {
    type: 'info',
    title: 'Subscription Optimization',
    description: 'You have 3 unused subscriptions costing $47/month',
    action: 'Review subscriptions',
    savings: 564
  },
  {
    type: 'warning',
    title: 'Weekend Overspending',
    description: 'Weekend spending is 40% higher than weekdays',
    action: 'Set weekend budget limits'
  }
];

const budgetGoals: BudgetGoal[] = [
  { category: 'Food & Dining', current: 850, target: 800, timeframe: 'Monthly', status: 'over-budget' },
  { category: 'Transportation', current: 420, target: 500, timeframe: 'Monthly', status: 'under-budget' },
  { category: 'Shopping', current: 650, target: 600, timeframe: 'Monthly', status: 'over-budget' },
  { category: 'Entertainment', current: 320, target: 400, timeframe: 'Monthly', status: 'on-track' }
];

export function SmartSpendingScreen({ onBack }: SmartSpendingScreenProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [currentInsight, setCurrentInsight] = useState(0);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'trends' | 'insights' | 'budget'>('overview');
  const [searchTerm, setSearchTerm] = useState('');

  const totalSpent = spendingCategories.reduce((sum, cat) => sum + cat.amount, 0);
  const totalBudget = spendingCategories.reduce((sum, cat) => sum + cat.budget, 0);
  const budgetRemaining = totalBudget - totalSpent;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentInsight((prev) => (prev + 1) % aiInsights.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredTransactions = mockTransactions.filter(transaction =>
    transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.merchant.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryIcon = (category: string) => {
    const cat = spendingCategories.find(c => c.name === category);
    return cat?.icon || <DollarSign className="h-4 w-4" />;
  };

  const getCategoryColor = (category: string) => {
    const cat = spendingCategories.find(c => c.name === category);
    return cat?.color || '#6b7280';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--dark-bg)] via-[var(--dark-card)] to-[var(--dark-bg)] text-white overflow-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[var(--dark-bg)]/90 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="h-6 w-6" />
            </motion.button>
            <div>
              <h1 className="text-xl font-bold">Smart Spending</h1>
              <p className="text-sm text-gray-400">AI-Powered Financial Analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <BaptCoinMascot className="w-10 h-10" />
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 pb-4">
          <div className="flex bg-[var(--dark-card)] rounded-2xl p-1 border border-white/10">
            {(['overview', 'trends', 'insights', 'budget'] as const).map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedTab(tab)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  selectedTab === tab
                    ? 'bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {selectedTab === 'overview' && (
          <>
            {/* Spending Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-[var(--neon-turquoise)]/20 to-[var(--neon-purple)]/20 rounded-3xl p-6 border border-white/10"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">This Month's Spending</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowDetails(!showDetails)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  {showDetails ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </motion.button>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <p className="text-sm text-gray-400">Total Spent</p>
                  {showDetails ? (
                    <p className="text-2xl font-bold text-red-400">${totalSpent.toLocaleString()}</p>
                  ) : (
                    <p className="text-2xl font-bold text-white">••••••</p>
                  )}
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400">Budget</p>
                  <p className="text-2xl font-bold text-[var(--neon-turquoise)]">${totalBudget.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400">Remaining</p>
                  <p className={`text-2xl font-bold ${budgetRemaining >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    ${Math.abs(budgetRemaining).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Budget Progress */}
              <div className="w-full bg-white/10 rounded-full h-4 mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((totalSpent / totalBudget) * 100, 100)}%` }}
                  transition={{ duration: 1 }}
                  className={`h-4 rounded-full ${
                    totalSpent > totalBudget 
                      ? 'bg-gradient-to-r from-red-500 to-red-600' 
                      : 'bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)]'
                  }`}
                />
              </div>
              <p className="text-sm text-center text-gray-400">
                {((totalSpent / totalBudget) * 100).toFixed(1)}% of budget used
              </p>
            </motion.div>

            {/* Spending Categories */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Spending Categories</h2>
              {spendingCategories.map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
                  className="bg-[var(--dark-card)] rounded-2xl p-4 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${category.color}20` }}
                      >
                        <div style={{ color: category.color }}>
                          {category.icon}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold">{category.name}</h3>
                        <p className="text-sm text-gray-400">{category.transactions} transactions</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">${category.amount.toLocaleString()}</p>
                      <div className={`flex items-center gap-1 text-sm ${
                        category.trend >= 0 ? 'text-red-400' : 'text-green-400'
                      }`}>
                        {category.trend >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        <span>{category.trend >= 0 ? '+' : ''}{category.trend}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Category Progress */}
                  <div className="mb-2">
                    <div className="flex justify-between text-sm mb-1">
                      <span>${category.amount.toLocaleString()}</span>
                      <span>${category.budget.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((category.amount / category.budget) * 100, 100)}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className="h-2 rounded-full"
                        style={{ 
                          backgroundColor: category.amount > category.budget ? '#ef4444' : category.color 
                        }}
                      />
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className={`inline-flex px-2 py-1 rounded-full text-xs ${
                    category.amount > category.budget
                      ? 'bg-red-500/20 text-red-400'
                      : category.amount > category.budget * 0.8
                      ? 'bg-yellow-500/20 text-yellow-400'
                      : 'bg-green-500/20 text-green-400'
                  }`}>
                    {category.amount > category.budget 
                      ? 'Over Budget' 
                      : category.amount > category.budget * 0.8 
                      ? 'Near Limit' 
                      : 'On Track'}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Recent Transactions */}
            <div className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold">Recent Transactions</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-xl text-sm focus:outline-none focus:border-[var(--neon-turquoise)] transition-colors"
                  />
                </div>
              </div>
              
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {filteredTransactions.map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${getCategoryColor(transaction.category)}20` }}
                      >
                        <div style={{ color: getCategoryColor(transaction.category) }}>
                          {transaction.type === 'income' ? (
                            <Plus className="h-4 w-4" />
                          ) : (
                            getCategoryIcon(transaction.category)
                          )}
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <span>{transaction.merchant}</span>
                          {transaction.location && (
                            <>
                              <span>•</span>
                              <span>{transaction.location}</span>
                            </>
                          )}
                          {transaction.recurring && (
                            <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-full text-xs">
                              Recurring
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${
                        transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-400">{new Date(transaction.date).toLocaleDateString()}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </>
        )}

        {selectedTab === 'trends' && (
          <>
            {/* Spending Trends */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-lg font-bold mb-4">Spending Trends</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={spendingTrends}>
                    <defs>
                      <linearGradient id="spendingGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--neon-purple)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--neon-purple)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--dark-card)', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="amount" 
                      stroke="var(--neon-purple)" 
                      fill="url(#spendingGradient)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Daily Spending */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-lg font-bold mb-4">Daily Spending Pattern</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dailySpending}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--dark-card)', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px'
                      }}
                    />
                    <Bar dataKey="amount" fill="var(--neon-turquoise)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Category Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-lg font-bold mb-4">Category Distribution</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsChart data={spendingCategories}>
                    {spendingCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </RechartsChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {spendingCategories.map((category, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="text-sm">{category.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}

        {selectedTab === 'insights' && (
          <>
            {/* AI Insights Carousel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-[var(--neon-gold)]/20 to-[var(--neon-turquoise)]/20 rounded-2xl p-6 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <BaptCoinMascot className="w-8 h-8" />
                <h3 className="font-bold text-[var(--neon-gold)]">AI Spending Insights</h3>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentInsight}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  <div className={`flex items-start gap-3 p-4 rounded-xl ${
                    aiInsights[currentInsight].type === 'warning' ? 'bg-red-500/20 border border-red-500/30' :
                    aiInsights[currentInsight].type === 'success' ? 'bg-green-500/20 border border-green-500/30' :
                    'bg-blue-500/20 border border-blue-500/30'
                  }`}>
                    {aiInsights[currentInsight].type === 'warning' && <AlertCircle className="h-5 w-5 text-red-400 mt-0.5" />}
                    {aiInsights[currentInsight].type === 'success' && <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />}
                    {aiInsights[currentInsight].type === 'info' && <Lightbulb className="h-5 w-5 text-blue-400 mt-0.5" />}
                    <div>
                      <h4 className="font-bold mb-1">{aiInsights[currentInsight].title}</h4>
                      <p className="text-sm text-gray-300 mb-2">{aiInsights[currentInsight].description}</p>
                      {aiInsights[currentInsight].action && (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="px-3 py-1 bg-white/20 rounded-full text-xs hover:bg-white/30 transition-colors"
                        >
                          {aiInsights[currentInsight].action}
                        </motion.button>
                      )}
                      {aiInsights[currentInsight].savings && (
                        <div className="mt-2 text-xs text-green-400">
                          Potential yearly savings: ${aiInsights[currentInsight].savings}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Insight Indicators */}
              <div className="flex justify-center gap-2 mt-4">
                {aiInsights.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentInsight(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      currentInsight === index ? 'bg-[var(--neon-gold)]' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </motion.div>

            {/* All Insights */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold">All Insights</h2>
              {aiInsights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-[var(--dark-card)] rounded-2xl p-4 border ${
                    insight.type === 'warning' ? 'border-red-500/30' :
                    insight.type === 'success' ? 'border-green-500/30' :
                    'border-blue-500/30'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {insight.type === 'warning' && <AlertCircle className="h-5 w-5 text-red-400 mt-0.5" />}
                    {insight.type === 'success' && <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />}
                    {insight.type === 'info' && <Lightbulb className="h-5 w-5 text-blue-400 mt-0.5" />}
                    <div className="flex-1">
                      <h3 className="font-bold mb-1">{insight.title}</h3>
                      <p className="text-sm text-gray-400 mb-2">{insight.description}</p>
                      <div className="flex items-center justify-between">
                        {insight.action && (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-4 py-2 bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] text-black rounded-xl text-sm font-medium"
                          >
                            {insight.action}
                          </motion.button>
                        )}
                        {insight.savings && (
                          <span className="text-sm text-green-400 font-medium">
                            Save ${insight.savings}/year
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {selectedTab === 'budget' && (
          <>
            {/* Budget Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-lg font-bold mb-4">Budget Goals</h2>
              <div className="space-y-4">
                {budgetGoals.map((goal, index) => (
                  <motion.div
                    key={goal.category}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/5 rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium">{goal.category}</h3>
                      <div className={`px-2 py-1 rounded-full text-xs ${
                        goal.status === 'on-track' ? 'bg-green-500/20 text-green-400' :
                        goal.status === 'under-budget' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {goal.status.replace('-', ' ').toUpperCase()}
                      </div>
                    </div>
                    <div className="mb-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span>${goal.current.toLocaleString()}</span>
                        <span>${goal.target.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                          className={`h-3 rounded-full ${
                            goal.status === 'over-budget' 
                              ? 'bg-red-500' 
                              : goal.status === 'under-budget'
                              ? 'bg-blue-500'
                              : 'bg-green-500'
                          }`}
                        />
                      </div>
                    </div>
                    <p className="text-xs text-gray-400">{goal.timeframe} budget</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Budget Adjustment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-lg font-bold mb-4">Quick Budget Adjustments</h2>
              <div className="space-y-4">
                {spendingCategories.map((category, index) => (
                  <div key={category.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${category.color}20` }}
                      >
                        <div style={{ color: category.color }}>
                          {category.icon}
                        </div>
                      </div>
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">${category.budget}</span>
                      <div className="flex gap-1">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center hover:bg-red-500/30 transition-colors"
                        >
                          <Minus className="h-4 w-4 text-red-400" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center hover:bg-green-500/30 transition-colors"
                        >
                          <Plus className="h-4 w-4 text-green-400" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}