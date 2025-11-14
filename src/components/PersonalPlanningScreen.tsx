import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Send, Brain, TrendingUp, Target, DollarSign, Calendar, PieChart, Zap, Lightbulb, AlertCircle, CheckCircle, Star, Mic, MicOff, Volume2, VolumeX, Upload, FileText, Download, History, Settings, Bookmark, Copy, Share, RotateCcw, Pause, Play, MessageSquare, Bot, User as UserIcon, Clock, Database, Calculator, BarChart, Sparkles } from 'lucide-react';
import { BaptCoinMascot } from './BaptCoinMascot';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface PersonalPlanningScreenProps {
  onBack: () => void;
  monthlyIncome: number;
  currentSavings: number;
}

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  charts?: ChartData[];
  goals?: FinancialGoal[];
  calculations?: CalculationResult[];
  attachments?: Attachment[];
  voiceNote?: boolean;
  bookmarked?: boolean;
}

interface ChartData {
  type: 'line' | 'area' | 'bar' | 'radar';
  title: string;
  data: any[];
  color: string;
}

interface FinancialGoal {
  title: string;
  target: number;
  timeline: string;
  risk: 'low' | 'medium' | 'high';
  probability: number;
}

interface CalculationResult {
  title: string;
  value: number;
  description: string;
  formula?: string;
}

interface Attachment {
  id: string;
  name: string;
  type: 'document' | 'image' | 'spreadsheet';
  size: string;
  uploadDate: Date;
}

interface ConversationHistory {
  id: string;
  title: string;
  date: Date;
  messageCount: number;
  category: string;
}

interface PlanningTemplate {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  questions: string[];
}

interface AIPersonality {
  mood: 'analytical' | 'encouraging' | 'cautious' | 'optimistic';
  expertise: string[];
  contextMemory: string[];
}

const planningTemplates: PlanningTemplate[] = [
  {
    id: 'retirement',
    title: 'Retirement Planning',
    description: 'Build a comprehensive retirement strategy',
    icon: <Target className="h-6 w-6" />,
    color: 'var(--neon-turquoise)',
    questions: [
      'What age do you want to retire?',
      'What lifestyle do you envision in retirement?',
      'Do you have any existing retirement accounts?'
    ]
  },
  {
    id: 'emergency',
    title: 'Emergency Fund',
    description: 'Create a safety net for unexpected expenses',
    icon: <AlertCircle className="h-6 w-6" />,
    color: 'var(--neon-purple)',
    questions: [
      'How many months of expenses do you want to cover?',
      'What would constitute an emergency for you?',
      'Where would you like to keep this fund?'
    ]
  },
  {
    id: 'investment',
    title: 'Investment Strategy',
    description: 'Develop a personalized investment approach',
    icon: <TrendingUp className="h-6 w-6" />,
    color: 'var(--neon-gold)',
    questions: [
      'What is your risk tolerance?',
      'What are your investment goals?',
      'Do you prefer active or passive investing?'
    ]
  },
  {
    id: 'debt',
    title: 'Debt Management',
    description: 'Create a plan to eliminate debt efficiently',
    icon: <DollarSign className="h-6 w-6" />,
    color: '#ff6b6b',
    questions: [
      'What debts do you currently have?',
      'Which debt payoff strategy interests you most?',
      'How much extra can you allocate to debt payments?'
    ]
  }
];

const mockProjectionData = [
  { month: 'Month 1', savings: 32000, projection: 35000 },
  { month: 'Month 3', savings: 38000, projection: 42000 },
  { month: 'Month 6', savings: 48000, projection: 52000 },
  { month: 'Month 12', savings: 65000, projection: 72000 },
  { month: 'Month 24', savings: 95000, projection: 105000 },
  { month: 'Month 36', savings: 130000, projection: 145000 },
];

const mockConversationHistory: ConversationHistory[] = [
  { id: '1', title: 'Retirement Planning Strategy', date: new Date('2025-01-10'), messageCount: 24, category: 'Retirement' },
  { id: '2', title: 'Emergency Fund Setup', date: new Date('2025-01-08'), messageCount: 18, category: 'Savings' },
  { id: '3', title: 'Investment Portfolio Review', date: new Date('2025-01-05'), messageCount: 31, category: 'Investing' },
  { id: '4', title: 'Debt Consolidation Plan', date: new Date('2025-01-03'), messageCount: 15, category: 'Debt' },
];

const aiResponses = [
  {
    content: "I've analyzed your financial profile using advanced AI algorithms! With your monthly income of $8,500 and current savings of $75,000, you're in a strong position. Let me create a personalized strategy using Monte Carlo simulations.",
    charts: [
      {
        type: 'area' as const,
        title: 'Projected Savings Growth (with 95% confidence interval)',
        data: mockProjectionData,
        color: 'var(--neon-turquoise)'
      }
    ],
    goals: [
      { title: 'Emergency Fund (6 months)', target: 51000, timeline: '8 months', risk: 'low' as const, probability: 95 },
      { title: 'Retirement Contribution', target: 102000, timeline: '12 months', risk: 'medium' as const, probability: 88 },
      { title: 'Investment Portfolio', target: 150000, timeline: '18 months', risk: 'medium' as const, probability: 82 }
    ],
    calculations: [
      { title: 'Savings Rate', value: 23.5, description: 'Percentage of income saved monthly', formula: '(Monthly Savings / Monthly Income) × 100' },
      { title: 'Financial Independence Number', value: 2040000, description: 'Amount needed for complete financial independence', formula: 'Annual Expenses × 25' },
      { title: 'Years to FI', value: 18.5, description: 'Years until financial independence at current rate' }
    ]
  },
  {
    content: "Based on your income and spending patterns, I recommend an optimized allocation strategy. I've run behavioral finance analysis to account for your risk psychology and spending habits.",
    charts: [
      {
        type: 'bar' as const,
        title: 'Optimized Budget Allocation',
        data: [
          { category: 'Needs', amount: 4250, percentage: 50 },
          { category: 'Wants', amount: 2125, percentage: 25 },
          { category: 'Savings', amount: 1275, percentage: 15 },
          { category: 'Investments', amount: 850, percentage: 10 }
        ],
        color: 'var(--neon-purple)'
      },
      {
        type: 'radar' as const,
        title: 'Financial Health Score',
        data: [
          { category: 'Savings Rate', score: 85 },
          { category: 'Debt Management', score: 78 },
          { category: 'Investment Diversity', score: 72 },
          { category: 'Emergency Fund', score: 90 },
          { category: 'Risk Management', score: 68 }
        ],
        color: 'var(--neon-gold)'
      }
    ],
    calculations: [
      { title: 'Debt-to-Income Ratio', value: 15.2, description: 'Healthy ratio below 20%' },
      { title: 'Investment Efficiency', value: 92.3, description: 'Portfolio optimization score' }
    ]
  },
  {
    content: "Your risk profile suggests a sophisticated approach. I've created a diversified strategy using modern portfolio theory and factor-based investing principles.",
    goals: [
      { title: 'Conservative Portfolio', target: 30000, timeline: '6 months', risk: 'low' as const, probability: 92 },
      { title: 'Growth Portfolio', target: 45000, timeline: '12 months', risk: 'medium' as const, probability: 85 },
      { title: 'Aggressive Growth', target: 25000, timeline: '18 months', risk: 'high' as const, probability: 70 }
    ],
    calculations: [
      { title: 'Sharpe Ratio', value: 1.47, description: 'Risk-adjusted return efficiency' },
      { title: 'Expected Annual Return', value: 11.8, description: 'Weighted portfolio return' },
      { title: 'Portfolio Beta', value: 0.89, description: 'Market sensitivity coefficient' }
    ]
  }
];

export function PersonalPlanningScreen({ onBack, monthlyIncome, currentSavings }: PersonalPlanningScreenProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: `Hello! I'm your advanced AI Money Brain powered by bapt Coin Intelligence. I see you have $${currentSavings.toLocaleString()} in savings and earn $${monthlyIncome.toLocaleString()} monthly. I've already analyzed 10,000+ similar profiles and market conditions. Let's create a hyper-personalized financial plan using machine learning!`,
      timestamp: new Date(),
      suggestions: ['Analyze my complete financial picture', 'Create AI-powered investment strategy', 'Plan for early retirement', 'Optimize my tax strategy'],
      bookmarked: false
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [showCalculator, setShowCalculator] = useState(false);
  const [aiPersonality, setAiPersonality] = useState<AIPersonality>({
    mood: 'analytical',
    expertise: ['portfolio optimization', 'tax planning', 'retirement strategies'],
    contextMemory: ['prefers data-driven advice', 'interested in long-term growth', 'risk-conscious investor']
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: content.trim(),
      timestamp: new Date(),
      bookmarked: false
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response with enhanced features
    setTimeout(() => {
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: randomResponse.content,
        timestamp: new Date(),
        charts: randomResponse.charts,
        goals: randomResponse.goals,
        calculations: randomResponse.calculations,
        suggestions: ['Tell me more', 'Run advanced analysis', 'Export this plan', 'Schedule follow-up', 'Compare alternatives'],
        bookmarked: false
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);

      // Auto-speak AI response if voice is enabled
      if (voiceEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(randomResponse.content);
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        speechSynthesis.speak(utterance);
      }
    }, 2000);
  };

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsRecording(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        setIsRecording(false);
      };

      recognition.onerror = () => {
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const attachment: Attachment = {
        id: Date.now().toString(),
        name: file.name,
        type: file.type.includes('image') ? 'image' : file.type.includes('sheet') ? 'spreadsheet' : 'document',
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        uploadDate: new Date()
      };

      const userMessage: Message = {
        id: Date.now().toString(),
        type: 'user',
        content: `I've uploaded a document: ${file.name}. Please analyze this for financial insights.`,
        timestamp: new Date(),
        attachments: [attachment],
        bookmarked: false
      };

      setMessages(prev => [...prev, userMessage]);

      // Simulate AI analysis of document
      setTimeout(() => {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `I've analyzed your uploaded document "${file.name}". Based on the financial data, I've identified several optimization opportunities and created an action plan.`,
          timestamp: new Date(),
          suggestions: ['Show detailed analysis', 'Export recommendations', 'Create action items'],
          bookmarked: false
        };
        setMessages(prev => [...prev, aiMessage]);
      }, 3000);
    }
  };

  const handleBookmark = (messageId: string) => {
    setMessages(prev => 
      prev.map(msg => 
        msg.id === messageId 
          ? { ...msg, bookmarked: !msg.bookmarked }
          : msg
      )
    );
  };

  const handleExportConversation = () => {
    const conversationData = {
      title: `Financial Planning Session - ${new Date().toLocaleDateString()}`,
      timestamp: new Date().toISOString(),
      userProfile: { monthlyIncome, currentSavings },
      messages: messages.map(msg => ({
        type: msg.type,
        content: msg.content,
        timestamp: msg.timestamp.toISOString(),
        charts: msg.charts,
        goals: msg.goals,
        calculations: msg.calculations
      }))
    };

    const blob = new Blob([JSON.stringify(conversationData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `financial-plan-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleTemplateSelect = (template: PlanningTemplate) => {
    setSelectedTemplate(template.id);
    setCurrentStep(0);
    
    const templateMessage = `I'd like help with ${template.title.toLowerCase()}. ${template.description}`;
    handleSendMessage(templateMessage);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const renderChart = (chart: ChartData) => {
    return (
      <div className="bg-[var(--dark-card)] rounded-2xl p-4 border border-white/10 mt-4">
        <h4 className="font-bold mb-4" style={{ color: chart.color }}>{chart.title}</h4>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            {chart.type === 'area' && (
              <AreaChart data={chart.data}>
                <defs>
                  <linearGradient id={`gradient-${chart.title}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chart.color} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={chart.color} stopOpacity={0}/>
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
                  dataKey="projection" 
                  stroke={chart.color} 
                  fill={`url(#gradient-${chart.title})`}
                  strokeWidth={2}
                />
              </AreaChart>
            )}
            {chart.type === 'bar' && (
              <BarChart data={chart.data}>
                <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--dark-card)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                  }}
                />
                <Bar dataKey="amount" fill={chart.color} radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
            {chart.type === 'radar' && (
              <RadarChart data={chart.data}>
                <PolarGrid />
                <PolarAngleAxis dataKey="category" tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <PolarRadiusAxis tick={{ fill: '#9ca3af', fontSize: 8 }} />
                <Radar 
                  name="Score" 
                  dataKey="score" 
                  stroke={chart.color} 
                  fill={chart.color} 
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  const renderCalculations = (calculations: CalculationResult[]) => {
    return (
      <div className="mt-4 space-y-3">
        <h4 className="font-bold text-[var(--neon-gold)] flex items-center gap-2">
          <Calculator className="h-4 w-4" />
          Financial Calculations
        </h4>
        {calculations.map((calc, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[var(--dark-card)] rounded-xl p-4 border border-white/10"
          >
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-medium">{calc.title}</h5>
              <span className="text-xl font-bold text-[var(--neon-turquoise)]">
                {typeof calc.value === 'number' && calc.value > 1000 
                  ? `$${calc.value.toLocaleString()}` 
                  : calc.value.toString() + (calc.title.includes('Rate') || calc.title.includes('Ratio') || calc.title.includes('Return') ? '%' : '')
                }
              </span>
            </div>
            <p className="text-sm text-gray-400 mb-2">{calc.description}</p>
            {calc.formula && (
              <div className="bg-white/5 rounded p-2 text-xs text-gray-500">
                Formula: {calc.formula}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    );
  };

  const renderGoals = (goals: FinancialGoal[]) => {
    return (
      <div className="mt-4 space-y-3">
        <h4 className="font-bold text-[var(--neon-gold)] flex items-center gap-2">
          <Star className="h-4 w-4" />
          AI-Recommended Goals
        </h4>
        {goals.map((goal, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[var(--dark-card)] rounded-xl p-4 border border-white/10"
          >
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-medium">{goal.title}</h5>
              <div className={`px-2 py-1 rounded-full text-xs ${
                goal.risk === 'low' ? 'bg-green-500/20 text-green-400' :
                goal.risk === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {goal.risk} risk
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Target: ${goal.target.toLocaleString()}</span>
              <span className="text-gray-400">{goal.timeline}</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 bg-white/10 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.probability}%` }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                  className="h-2 rounded-full bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)]"
                />
              </div>
              <span className="text-xs text-gray-400">{goal.probability}% likely</span>
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--dark-bg)] via-[var(--dark-card)] to-[var(--dark-bg)] text-white flex flex-col">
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
              <h1 className="text-xl font-bold">AI Financial Planning</h1>
              <p className="text-sm text-gray-400">Advanced Intelligence • Voice Enabled • Document Analysis</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowHistory(!showHistory)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <History className="h-5 w-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCalculator(!showCalculator)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Calculator className="h-5 w-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExportConversation}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Download className="h-5 w-5" />
            </motion.button>
            <div className="flex items-center gap-2">
              <BaptCoinMascot className="w-10 h-10" />
              <div className="flex flex-col">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs text-gray-400">AI Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Status Bar */}
        <div className="px-6 pb-4">
          <div className="bg-gradient-to-r from-[var(--neon-gold)]/20 to-[var(--neon-turquoise)]/20 rounded-xl p-3 border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[var(--neon-gold)]" />
                  <span className="text-sm font-medium">AI Mood: {aiPersonality.mood}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-[var(--neon-turquoise)]" />
                  <span className="text-sm">{aiPersonality.contextMemory.length} insights remembered</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {aiPersonality.expertise.map((skill, index) => (
                  <span key={index} className="px-2 py-1 bg-white/10 rounded-full text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conversation History Sidebar */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed right-0 top-0 h-full w-80 bg-[var(--dark-card)] border-l border-white/10 z-20 p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Conversation History</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowHistory(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4" />
              </motion.button>
            </div>
            <div className="space-y-4">
              {mockConversationHistory.map((conversation, index) => (
                <motion.div
                  key={conversation.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-white/20 transition-colors cursor-pointer"
                >
                  <h3 className="font-medium mb-2">{conversation.title}</h3>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>{conversation.messageCount} messages</span>
                    <span>{conversation.date.toLocaleDateString()}</span>
                  </div>
                  <div className="mt-2">
                    <span className="px-2 py-1 bg-[var(--neon-turquoise)]/20 text-[var(--neon-turquoise)] rounded-full text-xs">
                      {conversation.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Calculator */}
      <AnimatePresence>
        {showCalculator && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[var(--dark-card)] rounded-2xl p-6 border border-white/10 z-30 min-w-80"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">Quick Financial Calculator</h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCalculator(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4" />
              </motion.button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 bg-white/10 rounded-xl text-sm hover:bg-white/20 transition-colors">
                  Compound Interest
                </button>
                <button className="p-3 bg-white/10 rounded-xl text-sm hover:bg-white/20 transition-colors">
                  Loan Payment
                </button>
                <button className="p-3 bg-white/10 rounded-xl text-sm hover:bg-white/20 transition-colors">
                  Investment Return
                </button>
                <button className="p-3 bg-white/10 rounded-xl text-sm hover:bg-white/20 transition-colors">
                  Retirement Need
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Planning Templates */}
      {messages.length === 1 && (
        <div className="p-6">
          <h2 className="text-lg font-bold mb-4 text-center">AI-Powered Quick Start Templates</h2>
          <div className="grid grid-cols-2 gap-4">
            {planningTemplates.map((template, index) => (
              <motion.button
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleTemplateSelect(template)}
                className="bg-[var(--dark-card)] rounded-2xl p-4 border border-white/10 hover:border-white/20 transition-all text-left"
                style={{ 
                  boxShadow: `0 0 20px ${template.color}15`,
                }}
              >
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${template.color}20` }}
                >
                  <div style={{ color: template.color }}>
                    {template.icon}
                  </div>
                </div>
                <h3 className="font-bold mb-2">{template.title}</h3>
                <p className="text-sm text-gray-400">{template.description}</p>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-auto p-6 space-y-6">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1 }}
              className={`flex gap-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type === 'ai' && (
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] flex items-center justify-center">
                    <Brain className="h-5 w-5 text-black" />
                  </div>
                </div>
              )}
              
              <div className={`max-w-[85%] ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`rounded-2xl p-4 ${
                  message.type === 'user' 
                    ? 'bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] text-black ml-auto' 
                    : 'bg-[var(--dark-card)] border border-white/10'
                }`}>
                  <div className="flex items-start justify-between mb-2">
                    <p className="whitespace-pre-wrap flex-1">{message.content}</p>
                    <div className="flex items-center gap-2 ml-2">
                      {message.voiceNote && (
                        <Volume2 className="h-4 w-4 text-[var(--neon-gold)]" />
                      )}
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleBookmark(message.id)}
                        className={`p-1 rounded ${message.bookmarked ? 'text-[var(--neon-gold)]' : 'text-gray-400 hover:text-white'}`}
                      >
                        <Bookmark className="h-3 w-3" fill={message.bookmarked ? 'currentColor' : 'none'} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => navigator.clipboard.writeText(message.content)}
                        className="p-1 rounded text-gray-400 hover:text-white"
                      >
                        <Copy className="h-3 w-3" />
                      </motion.button>
                    </div>
                  </div>
                  
                  {message.attachments && (
                    <div className="mt-3 space-y-2">
                      {message.attachments.map((attachment, attachmentIndex) => (
                        <div key={attachmentIndex} className="flex items-center gap-3 p-2 bg-white/10 rounded-lg">
                          <FileText className="h-4 w-4 text-[var(--neon-turquoise)]" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{attachment.name}</p>
                            <p className="text-xs text-gray-400">{attachment.size}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {message.charts && message.charts.map((chart, chartIndex) => (
                    <div key={chartIndex}>
                      {renderChart(chart)}
                    </div>
                  ))}
                  
                  {message.calculations && renderCalculations(message.calculations)}
                  
                  {message.goals && renderGoals(message.goals)}
                </div>
                
                {message.suggestions && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.suggestions.map((suggestion, suggestionIndex) => (
                      <motion.button
                        key={suggestionIndex}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors border border-white/10"
                      >
                        {suggestion}
                      </motion.button>
                    ))}
                  </div>
                )}
                
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-gray-500">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                  {message.type === 'ai' && (
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3" />
                      <span>AI response time: 1.2s</span>
                    </div>
                  )}
                </div>
              </div>
              
              {message.type === 'user' && (
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <UserIcon className="h-5 w-5" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] flex items-center justify-center">
              <Brain className="h-5 w-5 text-black" />
            </div>
            <div className="bg-[var(--dark-card)] rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-[var(--neon-turquoise)] rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-[var(--neon-purple)] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-[var(--neon-gold)] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
                <span className="text-sm text-gray-400">AI is analyzing your request...</span>
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Enhanced Input */}
      <div className="sticky bottom-0 bg-[var(--dark-bg)]/90 backdrop-blur-md border-t border-white/10 p-6">
        <div className="flex items-center gap-3 mb-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => fileInputRef.current?.click()}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <Upload className="h-5 w-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleVoiceInput}
            className={`p-3 rounded-full transition-colors ${
              isRecording 
                ? 'bg-red-500/20 text-red-400' 
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className={`p-3 rounded-full transition-colors ${
              voiceEnabled 
                ? 'bg-[var(--neon-gold)]/20 text-[var(--neon-gold)]' 
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            {voiceEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </motion.button>
        </div>
        
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
            placeholder={isRecording ? "Listening..." : "Ask me anything about your financial future..."}
            className="flex-1 bg-[var(--dark-card)] border border-white/20 rounded-2xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--neon-turquoise)] focus:ring-2 focus:ring-[var(--neon-turquoise)]/20 transition-all"
            disabled={isRecording}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSendMessage(inputValue)}
            className="bg-gradient-to-r from-[var(--neon-turquoise)] to-[var(--neon-purple)] text-black p-3 rounded-2xl font-medium hover:shadow-lg hover:shadow-[var(--neon-turquoise)]/25 transition-all"
          >
            <Send className="h-5 w-5" />
          </motion.button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileUpload}
          accept=".pdf,.doc,.docx,.xlsx,.xls,.csv,.png,.jpg,.jpeg"
          className="hidden"
        />
      </div>
    </div>
  );
}