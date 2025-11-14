import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, TrendingUp, TrendingDown, PieChart, BarChart3, Shield, Zap, Target, Brain, DollarSign, Calendar, AlertTriangle, CheckCircle, Star, Globe, Building2, Coins } from 'lucide-react';
import { BaptCoinMascot } from './BaptCoinMascot';
import { LineChart, Line, AreaChart, Area, PieChart as RechartsChart, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar } from 'recharts';

interface InvestingPlansScreenProps {
  onBack: () => void;
  userSavings: number;
}

interface InvestmentPlan {
  id: string;
  name: string;
  description: string;
  risk: 'conservative' | 'balanced' | 'aggressive';
  expectedReturn: number;
  minInvestment: number;
  allocation: AssetAllocation[];
  features: string[];
  color: string;
  icon: React.ReactNode;
}

interface AssetAllocation {
  name: string;
  percentage: number;
  color: string;
  return: number;
}

interface MarketData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
}

interface PortfolioPerformance {
  period: string;
  conservative: number;
  balanced: number;
  aggressive: number;
}

interface RiskProfile {
  category: string;
  conservative: number;
  balanced: number;
  aggressive: number;
}

const investmentPlans: InvestmentPlan[] = [
  {
    id: 'conservative',
    name: 'Steady Growth',
    description: 'Low-risk portfolio focused on stability and consistent returns',
    risk: 'conservative',
    expectedReturn: 6.5,
    minInvestment: 1000,
    color: 'var(--neon-turquoise)',
    icon: <Shield className="h-6 w-6" />,
    allocation: [
      { name: 'Government Bonds', percentage: 50, color: '#60a5fa', return: 4.2 },
      { name: 'Corporate Bonds', percentage: 25, color: '#a78bfa', return: 5.8 },
      { name: 'Blue Chip Stocks', percentage: 20, color: '#34d399', return: 8.5 },
      { name: 'REITs', percentage: 5, color: '#fbbf24', return: 7.2 }
    ],
    features: ['Capital preservation', 'Regular dividends', 'Low volatility', 'Inflation protection']
  },
  {
    id: 'balanced',
    name: 'Smart Balance',
    description: 'Moderate-risk portfolio balancing growth with stability',
    risk: 'balanced',
    expectedReturn: 9.2,
    minInvestment: 2500,
    color: 'var(--neon-purple)',
    icon: <Target className="h-6 w-6" />,
    allocation: [
      { name: 'Growth Stocks', percentage: 40, color: '#10b981', return: 12.3 },
      { name: 'Value Stocks', percentage: 25, color: '#6366f1', return: 9.1 },
      { name: 'Bonds', percentage: 20, color: '#8b5cf6', return: 5.2 },
      { name: 'International', percentage: 10, color: '#f59e0b', return: 8.7 },
      { name: 'Commodities', percentage: 5, color: '#ef4444', return: 6.8 }
    ],
    features: ['Diversified exposure', 'Growth potential', 'Risk management', 'Global reach']
  },
  {
    id: 'aggressive',
    name: 'Growth Accelerator',
    description: 'High-risk, high-reward portfolio for maximum growth potential',
    risk: 'aggressive',
    expectedReturn: 13.8,
    minInvestment: 5000,
    color: 'var(--neon-gold)',
    icon: <Zap className="h-6 w-6" />,
    allocation: [
      { name: 'Tech Growth', percentage: 35, color: '#06b6d4', return: 18.5 },
      { name: 'Small Cap', percentage: 25, color: '#8b5cf6', return: 15.2 },
      { name: 'Emerging Markets', percentage: 20, color: '#f59e0b', return: 12.8 },
      { name: 'Crypto ETFs', percentage: 10, color: '#ffd700', return: 25.3 },
      { name: 'Growth Stocks', percentage: 10, color: '#10b981', return: 16.1 }
    ],
    features: ['High growth potential', 'Innovation exposure', 'Market beating returns', 'Long-term wealth building']
  }
];

const mockMarketData: MarketData[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 175.43, change: 2.87, changePercent: 1.67, volume: 58420000 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.56, change: -1.23, changePercent: -0.85, volume: 24680000 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.85, change: 4.12, changePercent: 1.10, volume: 31250000 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.91, change: -8.76, changePercent: -3.40, volume: 89760000 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.25, change: 23.41, changePercent: 2.75, volume: 45320000 },
  { symbol: 'BTC-USD', name: 'Bitcoin', price: 64250.75, change: 1850.32, changePercent: 2.97, volume: 28940000000 }
];

const performanceData: PortfolioPerformance[] = [
  { period: '1M', conservative: 0.8, balanced: 1.2, aggressive: 2.1 },
  { period: '3M', conservative: 2.1, balanced: 3.8, aggressive: 6.2 },
  { period: '6M', conservative: 4.2, balanced: 7.1, aggressive: 11.8 },
  { period: '1Y', conservative: 6.5, balanced: 9.2, aggressive: 13.8 },
  { period: '3Y', conservative: 18.5, balanced: 28.2, aggressive: 45.6 },
  { period: '5Y', conservative: 35.8, balanced: 58.3, aggressive: 95.2 }
];

const riskAnalysis: RiskProfile[] = [
  { category: 'Volatility', conservative: 2, balanced: 4, aggressive: 8 },
  { category: 'Market Risk', conservative: 3, balanced: 5, aggressive: 9 },
  { category: 'Liquidity', conservative: 9, balanced: 8, aggressive: 6 },
  { category: 'Diversification', conservative: 8, balanced: 9, aggressive: 6 },
  { category: 'Growth Potential', conservative: 4, balanced: 7, aggressive: 10 },
  { category: 'Stability', conservative: 9, balanced: 6, aggressive: 3 }
];

export function InvestingPlansScreen({ onBack, userSavings }: InvestingPlansScreenProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>('balanced');
  const [investmentAmount, setInvestmentAmount] = useState<number>(Math.min(10000, userSavings * 0.3));
  const [timeHorizon, setTimeHorizon] = useState<number>(10);
  const [showMarketData, setShowMarketData] = useState(true);
  const [selectedTab, setSelectedTab] = useState<'plans' | 'analysis' | 'market'>('plans');

  const selectedPlanData = investmentPlans.find(plan => plan.id === selectedPlan);
  const projectedValue = investmentAmount * Math.pow(1 + (selectedPlanData?.expectedReturn || 9.2) / 100, timeHorizon);
  const totalReturns = projectedValue - investmentAmount;

  const projectionData = Array.from({ length: timeHorizon + 1 }, (_, i) => ({
    year: i,
    value: investmentAmount * Math.pow(1 + (selectedPlanData?.expectedReturn || 9.2) / 100, i),
    conservative: investmentAmount * Math.pow(1.065, i),
    balanced: investmentAmount * Math.pow(1.092, i),
    aggressive: investmentAmount * Math.pow(1.138, i)
  }));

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
              <h1 className="text-xl font-bold">Investment Plans</h1>
              <p className="text-sm text-gray-400">Professional Portfolio Management</p>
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
            {(['plans', 'analysis', 'market'] as const).map((tab) => (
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
                {tab === 'plans' && 'Investment Plans'}
                {tab === 'analysis' && 'Risk Analysis'}
                {tab === 'market' && 'Market Data'}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {selectedTab === 'plans' && (
          <>
            {/* Investment Calculator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-[var(--neon-turquoise)]/20 to-[var(--neon-purple)]/20 rounded-3xl p-6 border border-white/10"
            >
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Brain className="h-5 w-5 text-[var(--neon-gold)]" />
                Investment Calculator
              </h2>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Investment Amount</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="number"
                      value={investmentAmount}
                      onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                      className="w-full bg-[var(--dark-card)] border border-white/20 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[var(--neon-turquoise)] transition-colors"
                      max={userSavings}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Time Horizon (years)</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="range"
                      min="1"
                      max="30"
                      value={timeHorizon}
                      onChange={(e) => setTimeHorizon(Number(e.target.value))}
                      className="w-full h-3 bg-white/10 rounded-lg slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>1Y</span>
                      <span className="font-bold text-white">{timeHorizon}Y</span>
                      <span>30Y</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[var(--dark-card)] rounded-2xl p-4 border border-white/10">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-sm text-gray-400">Initial Investment</p>
                    <p className="text-lg font-bold text-[var(--neon-turquoise)]">
                      ${investmentAmount.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Projected Value</p>
                    <p className="text-lg font-bold text-[var(--neon-purple)]">
                      ${Math.round(projectedValue).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Total Returns</p>
                    <p className="text-lg font-bold text-[var(--neon-gold)]">
                      ${Math.round(totalReturns).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Investment Plans */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Choose Your Strategy</h2>
              {investmentPlans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`bg-[var(--dark-card)] rounded-2xl p-6 border cursor-pointer transition-all ${
                    selectedPlan === plan.id 
                      ? 'border-white/30 shadow-lg' 
                      : 'border-white/10 hover:border-white/20'
                  }`}
                  style={selectedPlan === plan.id ? { 
                    boxShadow: `0 0 30px ${plan.color}25`
                  } : {}}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${plan.color}20` }}
                      >
                        <div style={{ color: plan.color }}>
                          {plan.icon}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{plan.name}</h3>
                        <p className="text-sm text-gray-400">{plan.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold" style={{ color: plan.color }}>
                        {plan.expectedReturn}%
                      </p>
                      <p className="text-xs text-gray-400">Expected Return</p>
                    </div>
                  </div>

                  {/* Asset Allocation */}
                  <div className="mb-4">
                    <h4 className="font-medium mb-2">Asset Allocation</h4>
                    <div className="space-y-2">
                      {plan.allocation.map((asset, assetIndex) => (
                        <div key={assetIndex} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: asset.color }}
                            />
                            <span className="text-sm">{asset.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-400">{asset.percentage}%</span>
                            <span className="text-xs text-green-400">+{asset.return}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {plan.features.map((feature, featureIndex) => (
                      <span
                        key={featureIndex}
                        className="px-2 py-1 bg-white/10 rounded-full text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Risk Badge */}
                  <div className="flex items-center justify-between mt-4">
                    <div className={`px-3 py-1 rounded-full text-xs ${
                      plan.risk === 'conservative' ? 'bg-green-500/20 text-green-400' :
                      plan.risk === 'balanced' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {plan.risk.toUpperCase()} RISK
                    </div>
                    <span className="text-sm text-gray-400">
                      Min. ${plan.minInvestment.toLocaleString()}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Projection Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10"
            >
              <h3 className="font-bold mb-4">Growth Projection</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={projectionData}>
                    <defs>
                      <linearGradient id="projectionGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={selectedPlanData?.color || 'var(--neon-turquoise)'} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={selectedPlanData?.color || 'var(--neon-turquoise)'} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#9ca3af', fontSize: 12 }}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#9ca3af', fontSize: 12 }}
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--dark-card)', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px'
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, 'Portfolio Value']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke={selectedPlanData?.color || 'var(--neon-turquoise)'} 
                      fill="url(#projectionGradient)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Action Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] text-black font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-[var(--neon-turquoise)]/25 transition-all"
            >
              Start Investing with {selectedPlanData?.name}
            </motion.button>
          </>
        )}

        {selectedTab === 'analysis' && (
          <>
            {/* Risk Analysis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-lg font-bold mb-4">Risk Profile Comparison</h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={riskAnalysis}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="category" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                    <PolarRadiusAxis tick={{ fill: '#9ca3af', fontSize: 10 }} />
                    <Radar 
                      name="Conservative" 
                      dataKey="conservative" 
                      stroke="var(--neon-turquoise)" 
                      fill="var(--neon-turquoise)" 
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                    <Radar 
                      name="Balanced" 
                      dataKey="balanced" 
                      stroke="var(--neon-purple)" 
                      fill="var(--neon-purple)" 
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                    <Radar 
                      name="Aggressive" 
                      dataKey="aggressive" 
                      stroke="var(--neon-gold)" 
                      fill="var(--neon-gold)" 
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Performance Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-lg font-bold mb-4">Historical Performance</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData}>
                    <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--dark-card)', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px'
                      }}
                    />
                    <Bar dataKey="conservative" fill="var(--neon-turquoise)" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="balanced" fill="var(--neon-purple)" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="aggressive" fill="var(--neon-gold)" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[var(--neon-turquoise)]" />
                  <span className="text-sm">Conservative</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[var(--neon-purple)]" />
                  <span className="text-sm">Balanced</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[var(--neon-gold)]" />
                  <span className="text-sm">Aggressive</span>
                </div>
              </div>
            </motion.div>
          </>
        )}

        {selectedTab === 'market' && (
          <>
            {/* Market Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Live Market Data</h2>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm text-gray-400">Live</span>
                </div>
              </div>
              
              <div className="space-y-3">
                {mockMarketData.map((stock, index) => (
                  <motion.div
                    key={stock.symbol}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] flex items-center justify-center">
                        {stock.symbol.includes('BTC') ? <Coins className="h-5 w-5 text-black" /> :
                         stock.symbol === 'GOOGL' ? <Globe className="h-5 w-5 text-black" /> :
                         <Building2 className="h-5 w-5 text-black" />}
                      </div>
                      <div>
                        <p className="font-medium">{stock.symbol}</p>
                        <p className="text-sm text-gray-400">{stock.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${stock.price.toLocaleString()}</p>
                      <div className={`flex items-center gap-1 text-sm ${
                        stock.change >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {stock.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        <span>{stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* AI Market Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-[var(--neon-gold)]/20 to-[var(--neon-turquoise)]/20 rounded-2xl p-6 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <BaptCoinMascot className="w-8 h-8" />
                <h3 className="font-bold text-[var(--neon-gold)]">AI Market Analysis</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">Tech sector showing strong momentum with NVIDIA leading at +2.75%</p>
                </div>
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">Tesla experiencing volatility (-3.40%) due to earnings concerns</p>
                </div>
                <div className="flex items-start gap-3">
                  <Star className="h-5 w-5 text-[var(--neon-gold)] mt-0.5 flex-shrink-0" />
                  <p className="text-sm">Bitcoin maintaining bullish trend above $64K resistance level</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}