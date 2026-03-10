"use client"
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  Building2,
  Target,
  BarChart3,
  Clock,
  ChevronRight,
  PlusCircle,
  LayoutDashboard,
  Trash2,
  RefreshCcw,
  Globe,
  Info,
  ChevronDown
} from 'lucide-react'
import { saveSession, getHistory, deleteSession } from './actions'

type SubIndustries = { [key: string]: string[] }
const SUB_INDUSTRIES: SubIndustries = {
  Technology: ['SaaS', 'Hardware', 'AI/ML', 'Cybersecurity', 'Web3'],
  Retail: ['E-commerce', 'Apparel', 'Grocery', 'Electronics'],
  Services: ['Consulting', 'Legal', 'Healthcare', 'Education'],
  Manufacturing: ['Automotive', 'Consumer Goods', 'Industrial'],
}

const REGIONS = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa'];
const REVENUE_BRACKETS = ['<$100k', '$100k - $500k', '$500k - $2M', '$2M - $10M', '$10M+'];
const FUNDING_OPTIONS = ['Bootstrapped', 'Pre-Seed', 'Seed', 'Series A/B', 'Private Equity', 'Public'];
const GOALS = ['Maximum Growth', 'Operational Efficiency', 'Market Expansion', 'Profit Optimization', 'Product Development'];

type StrategyPoint = { title: string; desc: string; category: 'Growth' | 'Ops' | 'Finance' }

type Session = {
  id: string
  date: string
  name: string
  industry: string
  strategy: StrategyPoint[]
  healthScore: string
  size: string
  stage: string
  region: string
  revenueRange: string
  fundingStatus: string
  goals: string
}

const INITIAL_DATA = {
  name: '',
  region: 'North America',
  industry: 'Technology',
  subIndustry: 'SaaS',
  size: '1-10',
  stage: 'Startup',
  revenueRange: '$100k - $500k',
  fundingStatus: 'Bootstrapped',
  goals: 'Maximum Growth'
}

// Unified style constant for absolute uniformity
const UNIFORM_TEXT = "text-sm font-black uppercase tracking-normal"
const LABEL_TEXT = "text-sm font-black uppercase tracking-normal text-slate-500"
const SECTION_TEXT = "text-sm font-black uppercase tracking-normal text-slate-900"

export default function UnifiedCommandCenter() {
  const [data, setData] = useState(INITIAL_DATA)
  const [history, setHistory] = useState<Session[]>([])
  const [activeSession, setActiveSession] = useState<Session | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    const loadHistory = async () => {
      const dbHistory = await getHistory();
      setHistory(dbHistory as any);
      if (dbHistory.length > 0 && !activeSession) {
        setActiveSession(dbHistory[0] as any);
      }
    };
    loadHistory();
  }, []);

  const generateStrategy = (config: typeof data): StrategyPoint[] => {
    return [
      { category: 'Growth', title: 'Regional Market Vector', desc: `Launch a targeted entry strategy into ${config.region}, leveraging ${config.subIndustry} trends for your ${config.stage} phase.` },
      { category: 'Ops', title: 'Workflow Optimization', desc: `Scale your ${config.size} person team efficiency by automating core ${config.subIndustry} operational pipelines.` },
      { category: 'Finance', title: 'Capital Allocation', desc: `Leverage your ${config.fundingStatus} status to optimize R&D allocation in the ${config.revenueRange} revenue segment.` },
      { category: 'Growth', title: 'Objective Alignment', desc: `Prioritize ${config.goals} by focusing on high-value ${config.industry} client acquisition channels.` },
      { category: 'Ops', title: 'Infrastructure Resilience', desc: `Audit ${config.subIndustry} stack to ensure stability during your current ${config.stage} growth spurt.` },
      { category: 'Finance', title: 'Revenue Acceleration', desc: `Review pricing models in ${config.region} to push past the ${config.revenueRange} bracket thresholds.` },
      { category: 'Growth', title: 'Strategic Roadmap', desc: `Build a 12-month ${config.goals} plan tailored for ${config.industry} sector volatility.` },
      { category: 'Ops', title: 'Resource Calibration', desc: `Align hiring plans with your ${config.fundingStatus} runway and ${config.size} team structure.` },
      { category: 'Finance', title: 'Unit Economics', desc: `Improve LTV/CAC ratios specifically for ${config.subIndustry} services targeting ${config.region}.` },
      { category: 'Growth', title: 'Market Positioning', desc: `Differentiate your ${config.industry} offering based on current ${config.stage} phase competitive advantages.` }
    ]
  }

  const handleGenerate = async () => {
    setIsGenerating(true)
    try {
      await new Promise(r => setTimeout(r, 1200));
      const strategy = generateStrategy(data)
      const newSession: Session = {
        id: Date.now().toString(),
        date: new Date().toLocaleTimeString(),
        name: data.name || 'Unnamed Analysis',
        industry: data.subIndustry,
        strategy: strategy,
        healthScore: (Math.random() * (9.8 - 7.5) + 7.5).toFixed(1),
        size: data.size,
        stage: data.stage,
        region: data.region,
        revenueRange: data.revenueRange,
        fundingStatus: data.fundingStatus,
        goals: data.goals
      }
      await saveSession(newSession);
      const updatedHistory = await getHistory();
      setHistory(updatedHistory as any);
      setActiveSession(newSession);
    } catch (error: any) {
      console.error('Failed to generate:', error);
      alert(`Strategic Synthesis Failed: ${error.message || 'Check connection'}`);
    } finally {
      setIsGenerating(false);
    }
  }

  const handleReset = () => {
    setData(INITIAL_DATA);
  }

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    await deleteSession(id);
    const updatedHistory = await getHistory();
    setHistory(updatedHistory as any);
    if (activeSession?.id === id) {
      setActiveSession(updatedHistory.length > 0 ? updatedHistory[0] as any : null);
    }
  }

  return (
    <div className={`max-w-7xl mx-auto min-h-screen px-4 py-12 flex flex-col gap-8 text-slate-800 ${UNIFORM_TEXT}`}>

      {/* Header Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between pb-8 border-b border-slate-100 gap-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-200">
            <LayoutDashboard className="text-white" size={32} />
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic leading-none">Intelligence Command</h1>
            <p className={`${LABEL_TEXT} mt-2`}>Professional Business Advisor v2.3 (Absolute Uniformity)</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="glass px-10 py-4 rounded-2xl border border-white flex items-center gap-4 shadow-xl shadow-slate-200/50">
            <div className={`w-3 h-3 rounded-full ${isGenerating ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500 shadow-lg shadow-emerald-200'}`}></div>
            <span className={`${UNIFORM_TEXT} text-slate-600`}>{isGenerating ? 'AI Synthesizing...' : 'Durable Logic Active'}</span>
          </div>
        </div>
      </div>

      {/* HORIZONTAL COMMAND DECK */}
      <div className="glass-card p-8 shadow-2xl shadow-blue-50/20 border-t-4 border-t-blue-600">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-10 items-start">

          {/* Identity Group */}
          <div className="space-y-4">
            <h3 className={`${SECTION_TEXT} flex items-center gap-2 mb-2`}>
              <Building2 size={16} className="text-blue-600" />
              Identity
            </h3>
            <div className="space-y-3">
              <div className="space-y-1">
                <label className={`${LABEL_TEXT} ml-1`}>Project Name</label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  className={`w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl focus:ring-4 focus:ring-blue-50 outline-none placeholder:text-slate-300 transition-all ${UNIFORM_TEXT}`}
                  placeholder="Acme Growth"
                />
              </div>
              <div className="space-y-1">
                <label className={`${LABEL_TEXT} ml-1`}>Market Region</label>
                <div className="relative">
                  <select
                    value={data.region}
                    onChange={(e) => setData({ ...data, region: e.target.value })}
                    className={`w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl outline-none appearance-none cursor-pointer ${UNIFORM_TEXT}`}
                  >
                    {REGIONS.map(reg => <option key={reg}>{reg}</option>)}
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Industry Group */}
          <div className="space-y-4">
            <h3 className={`${SECTION_TEXT} flex items-center gap-2 mb-2`}>
              <Globe size={16} className="text-blue-600" />
              Core Sector
            </h3>
            <div className="space-y-3">
              <div className="space-y-1">
                <label className={`${LABEL_TEXT} ml-1`}>Primary Sector</label>
                <select
                  value={data.industry}
                  onChange={(e) => setData({ ...data, industry: e.target.value, subIndustry: SUB_INDUSTRIES[e.target.value][0] })}
                  className={`w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl outline-none cursor-pointer ${UNIFORM_TEXT}`}
                >
                  {Object.keys(SUB_INDUSTRIES).map(ind => <option key={ind}>{ind}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className={`${LABEL_TEXT} ml-1`}>Specialization</label>
                <select
                  value={data.subIndustry}
                  onChange={(e) => setData({ ...data, subIndustry: e.target.value })}
                  className={`w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl outline-none cursor-pointer ${UNIFORM_TEXT}`}
                >
                  {SUB_INDUSTRIES[data.industry].map(sub => <option key={sub}>{sub}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Scale Group */}
          <div className="space-y-4">
            <h3 className={`${SECTION_TEXT} flex items-center gap-2 mb-2`}>
              <BarChart3 size={16} className="text-blue-600" />
              Metrical Scale
            </h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className={`${LABEL_TEXT} ml-1 flex items-center gap-1`}>Team <span title="Total employee count"><Info size={14} className="text-slate-300" /></span></label>
                  <select value={data.size} onChange={(e) => setData({ ...data, size: e.target.value })} className={`w-full bg-slate-50 border border-slate-100 px-3 py-3 rounded-xl cursor-pointer ${UNIFORM_TEXT}`}>
                    <option>1-10</option>
                    <option>11-50</option>
                    <option>51-200</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={`${LABEL_TEXT} ml-1 flex items-center gap-1`}>Stage <span title="Current business phase"><Info size={14} className="text-slate-300" /></span></label>
                  <select value={data.stage} onChange={(e) => setData({ ...data, stage: e.target.value })} className={`w-full bg-slate-50 border border-slate-100 px-3 py-3 rounded-xl cursor-pointer ${UNIFORM_TEXT}`}>
                    <option>Startup</option>
                    <option>Growth</option>
                    <option>Mature</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className={`${LABEL_TEXT} ml-1`}>Annual Revenue</label>
                <select value={data.revenueRange} onChange={(e) => setData({ ...data, revenueRange: e.target.value })} className={`w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl cursor-pointer ${UNIFORM_TEXT}`}>
                  {REVENUE_BRACKETS.map(opt => <option key={opt}>{opt}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Objectives & Capital */}
          <div className="space-y-4">
            <h3 className={`${SECTION_TEXT} flex items-center gap-2 mb-2`}>
              <Target size={16} className="text-blue-600" />
              Strategic Goal
            </h3>
            <div className="space-y-3">
              <div className="space-y-1">
                <label className={`${LABEL_TEXT} ml-1`}>Primary Objective</label>
                <select value={data.goals} onChange={(e) => setData({ ...data, goals: e.target.value })} className={`w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl cursor-pointer ${UNIFORM_TEXT}`}>
                  {GOALS.map(opt => <option key={opt}>{opt}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className={`${LABEL_TEXT} ml-1`}>Funding Velocity</label>
                <select value={data.fundingStatus} onChange={(e) => setData({ ...data, fundingStatus: e.target.value })} className={`w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl cursor-pointer ${UNIFORM_TEXT}`}>
                  {FUNDING_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="md:h-full flex flex-col justify-between pt-6 md:pt-0">
            <div className="hidden md:block"></div>
            <div className="space-y-3">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`w-full py-4 bg-blue-600 text-white rounded-xl shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50 ${UNIFORM_TEXT}`}
              >
                {isGenerating ? <RefreshCcw size={16} className="animate-spin" /> : <><Sparkles size={16} /> Update Strategy Insights</>}
              </button>
              <button
                onClick={handleReset}
                className={`${LABEL_TEXT} w-full py-1 flex items-center justify-center gap-2 hover:text-slate-700 transition-colors`}
              >
                <RefreshCcw size={14} /> Reset Deck
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* LOWER SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start mt-4">

        {/* Intelligence Vault (History) */}
        <div className="lg:col-span-1 glass-card p-8 min-h-[500px] flex flex-col shadow-2xl shadow-indigo-50/20 border-l-4 border-l-indigo-600">
          <h3 className={`${SECTION_TEXT} flex items-center gap-3 mb-8`}>
            <Clock size={18} className="text-indigo-600" />
            Intelligence Vault
          </h3>
          {history.length > 0 ? (
            <div className="space-y-3 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
              {history.map((session) => (
                <button
                  key={session.id}
                  onClick={() => setActiveSession(session)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group ${activeSession?.id === session.id ? 'bg-indigo-50 border-indigo-200 shadow-md shadow-indigo-50/50' : 'bg-transparent border-transparent hover:bg-slate-50'}`}
                >
                  <div className="flex-1 truncate">
                    <p className={`${UNIFORM_TEXT} truncate mb-1 leading-none text-slate-900`}>{session.name}</p>
                    <div className={`${LABEL_TEXT} flex items-center gap-2 overflow-hidden tracking-tighter`}>
                      <span className="truncate">{session.industry}</span>
                      <span className="text-slate-200">|</span>
                      <span>{session.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2
                      size={14}
                      className="text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                      onClick={(e) => handleDelete(e, session.id)}
                    />
                    <ChevronRight size={16} className={`transition-transform duration-300 ${activeSession?.id === session.id ? 'text-indigo-600 translate-x-1' : 'text-slate-300'}`} />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-20 opacity-30">
              <PlusCircle className="text-slate-400 mb-4" size={40} />
              <p className={`${LABEL_TEXT} leading-relaxed`}>No records found</p>
            </div>
          )}
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-3 space-y-10">
          <AnimatePresence mode="wait">
            {activeSession ? (
              <motion.div
                key={activeSession.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-12"
              >
                {/* Metrics Deck - Standardized size */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="glass-card p-10 flex flex-col justify-center border-l-8 border-emerald-500 shadow-2xl shadow-emerald-50">
                    <p className={`${LABEL_TEXT} mb-3`}>Efficiency Quotient</p>
                    <div className="flex items-center gap-3 text-emerald-600">
                      <h4 className={`${UNIFORM_TEXT} text-emerald-600`}>{activeSession.healthScore}</h4>
                      <span className={`${LABEL_TEXT} opacity-40`}>/ 10</span>
                    </div>
                  </div>
                  <div className="glass-card p-10 flex flex-col justify-center border-l-8 border-blue-600 shadow-2xl shadow-blue-50">
                    <p className={`${LABEL_TEXT} mb-3`}>Operational Vectors</p>
                    <div className="flex items-center gap-3 text-blue-600">
                      <h4 className={`${UNIFORM_TEXT} text-blue-600`}>10</h4>
                      <span className={`${LABEL_TEXT} px-2 py-0.5 bg-blue-50 rounded`}>Calibrated</span>
                    </div>
                  </div>
                  <div className="glass-card p-10 bg-slate-900 border-none text-white flex items-center justify-between shadow-2xl shadow-blue-900/10 relative overflow-hidden group">
                    <div className="space-y-2 relative z-10">
                      <p className={`${LABEL_TEXT} text-blue-400`}>Persistent Link</p>
                      <h4 className={`${UNIFORM_TEXT} text-white`}>ACTIVE ASYNC</h4>
                    </div>
                  </div>
                </div>

                {/* Tactical Protocol Display */}
                <div className="space-y-10 px-2">
                  <div className="flex items-center gap-6">
                    <div className="w-2.5 h-10 bg-blue-600 rounded-full shadow-lg shadow-blue-100"></div>
                    <div>
                      <h2 className={`${SECTION_TEXT} italic`}>Tactical Protocols</h2>
                      <p className={`${LABEL_TEXT} mt-1`}>Strategy Protocol 23.a-01 (Durable State Synchronization)</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {activeSession.strategy.map((item, idx) => (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        key={idx}
                        className="glass-card p-10 group hover:bg-white transition-all border border-transparent hover:border-blue-100 shadow-xl shadow-slate-100/50 hover:shadow-2xl hover:shadow-blue-50"
                      >
                        <div className="flex items-start gap-8">
                          <div className={`w-14 h-14 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 transform group-hover:rotate-[10deg] ${UNIFORM_TEXT}`}>
                            {idx + 1}
                          </div>
                          <div className="space-y-4 flex-1 pt-1">
                            <div className="flex items-center justify-between gap-4">
                              <h4 className={`${UNIFORM_TEXT} text-slate-900 leading-tight flex-1`}>
                                {item.title}
                              </h4>
                              <span className={`${LABEL_TEXT} px-2.5 py-1 bg-slate-100 rounded-full group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors`}>{item.category}</span>
                            </div>
                            {/* Content text is standardized text-sm but NOT bold/uppercase for readability */}
                            <p className="text-sm font-bold text-slate-500 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[600px] flex flex-col items-center justify-center text-center p-20 glass-card bg-white/40 border-dashed border-2 border-slate-200 shadow-inner">
                <div className="w-32 h-32 bg-white rounded-3xl shadow-2xl flex items-center justify-center mb-10 mx-auto animate-bounce shadow-blue-200">
                  <Sparkles size={64} className="text-blue-600" />
                </div>
                <h3 className="text-3xl font-black text-slate-300 uppercase italic">Ready to Sync</h3>
                <p className={`${LABEL_TEXT} mt-8 px-10 py-5 bg-white shadow-sm rounded-2xl`}>Use the top horizontal command deck to configure parameters and trigger strategic intelligence synthesis.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
