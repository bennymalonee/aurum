import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Cpu, 
  ShieldAlert, 
  BarChart3, 
  History, 
  Globe, 
  FlaskConical, 
  Users, 
  Settings, 
  BookOpen, 
  FileCheck,
  Search,
  Bell,
  HelpCircle,
  Wallet,
  Shield,
  Menu,
  X,
  Command as CommandIcon,
  AlertTriangle,
  Play,
  Pause,
  ChevronRight,
  Download,
  Zap,
  Lock,
  CheckCircle2,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  ArrowLeftRight,
  Activity,
  Plus,
  Sliders,
  Info,
  ShieldCheck,
  Settings2,
  Eye,
  ChevronLeft,
  Square,
  CheckSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { cn } from './lib/utils';
import { Screen, NavItem } from './types';

// --- Components ---

const Sidebar = ({ activeScreen, setScreen }: { activeScreen: Screen, setScreen: (s: Screen) => void }) => {
  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'markets', label: 'Markets', icon: 'TrendingUp' },
    { id: 'strategies', label: 'Strategies', icon: 'Cpu' },
    { id: 'bot-operator', label: 'Bot Operator', icon: 'Zap' },
    { id: 'risk-hub', label: 'Risk Hub', icon: 'ShieldAlert' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'audit-log', label: 'Audit Log', icon: 'History' },
    { id: 'broker', label: 'Broker', icon: 'Globe' },
  ];

  const adminItems: NavItem[] = [
    { id: 'backtest-lab', label: 'Backtest Lab', icon: 'FlaskConical' },
    { id: 'admin-team', label: 'Admin Team', icon: 'Users' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
    { id: 'docs', label: 'Docs', icon: 'BookOpen' },
    { id: 'compliance', label: 'Compliance', icon: 'FileCheck' },
  ];

  const IconMap: Record<string, any> = {
    LayoutDashboard, TrendingUp, Cpu, ShieldAlert, BarChart3, History, Globe, FlaskConical, Users, Settings, BookOpen, FileCheck, Zap
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface border-r border-outline-variant/15 flex flex-col z-40">
      <div className="p-6 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-on-primary">
            <Shield size={20} fill="currentColor" />
          </div>
          <div>
            <h1 className="text-xl font-headline font-bold tracking-tighter text-on-surface">AURUM FX</h1>
            <p className="text-[10px] text-primary uppercase tracking-[0.2em] font-bold">Institutional</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto no-scrollbar">
        <div className="px-3 py-2 text-[10px] font-bold text-on-surface-variant/50 uppercase tracking-widest">Main Terminal</div>
        {navItems.map((item) => {
          const Icon = IconMap[item.icon];
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setScreen(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 group",
                isActive 
                  ? "bg-surface-container-high text-primary border-l-2 border-primary" 
                  : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
              )}
            >
              <Icon size={18} className={cn(isActive ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface")} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}

        <div className="px-3 py-2 mt-6 text-[10px] font-bold text-on-surface-variant/50 uppercase tracking-widest">Vault Management</div>
        {adminItems.map((item) => {
          const Icon = IconMap[item.icon];
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setScreen(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 group",
                isActive 
                  ? "bg-surface-container-high text-primary border-l-2 border-primary" 
                  : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
              )}
            >
              <Icon size={18} className={cn(isActive ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface")} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-outline-variant/10">
        <button className="w-full py-3 bg-error-container/20 text-error border border-error/20 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-error-container/40 transition-colors flex items-center justify-center gap-2">
          <AlertTriangle size={14} />
          Emergency Stop
        </button>
        <div className="mt-4 flex items-center gap-3 px-2">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuALR11Z9qtubvjW0Y4KYL63SPnep9PnR_jjyh2w1MzdAX900kS0tHN9_noVKjnCMTbeogaGgmWQSECtwNvrCn_Hd9_D---QblWdlCwhCLgKjYeaTMHihm63ynSbles3A1MI8nes0hbTvu_wIitCdiJpFjm7qwikLnp55RBGWJgUSsMlCCl-dWgQVG-IbeyU2j6vXXsjXGzK4B3qjCLtf5PRwFet3DuwQKXENKRpcZ5McQ7CTIgZ6kV-iAgSkmq2ZiR-V1ELej8NqA" 
            alt="User" 
            className="w-8 h-8 rounded-full border border-outline-variant/20"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-on-surface">Admin_Main</span>
            <span className="text-[10px] text-on-surface-variant uppercase">Level 4 Clearance</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

const TopNav = ({ onSearchClick }: { onSearchClick: () => void }) => {
  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/15 flex items-center justify-between px-8 z-30">
      <div className="flex items-center gap-8">
        <div 
          onClick={onSearchClick}
          className="flex items-center gap-2 bg-surface-container-lowest px-3 py-1.5 rounded-sm border border-outline-variant/15 text-on-surface-variant text-xs cursor-pointer hover:bg-surface-container transition-colors w-64"
        >
          <Search size={14} />
          <span>Search Terminal...</span>
          <kbd className="ml-auto font-sans text-[10px] bg-surface-container-high px-1.5 py-0.5 rounded border border-outline-variant/30 text-primary">⌘K</kbd>
        </div>
        <nav className="hidden xl:flex items-center gap-6">
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">Broker Health</a>
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">Latency</a>
          <div className="flex items-center gap-3 px-4 py-1.5 bg-primary/5 rounded-full border border-primary/10">
            <Cpu size={12} className="text-primary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">AI Sentiment:</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-tertiary">Bullish (82%)</span>
          </div>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-1.5 rounded-sm border border-outline-variant/15">
          <Wallet size={14} className="text-primary" />
          <span className="text-sm font-bold tabular">$1,248,392.00</span>
        </div>
        <button className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-full transition-all">
          <Bell size={18} />
        </button>
        <button className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-full transition-all">
          <HelpCircle size={18} />
        </button>
      </div>
    </header>
  );
};

const CommandPalette = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-2xl bg-surface-container border border-outline-variant/20 rounded-xl overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-5 flex items-center gap-4 border-b border-outline-variant/15">
          <Search className="text-primary" size={20} />
          <input 
            autoFocus 
            placeholder="Search everything..." 
            className="bg-transparent border-none focus:ring-0 text-on-surface text-lg w-full placeholder:text-on-surface-variant/40"
          />
          <div className="px-2 py-1 bg-surface-container-lowest border border-outline-variant/20 rounded text-[10px] font-bold text-on-surface-variant uppercase">Esc</div>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          <div className="mb-4">
            <h3 className="px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/60">Quick Actions</h3>
            <div className="space-y-0.5">
              <button className="w-full flex items-center gap-4 px-4 py-3 rounded group hover:bg-surface-bright transition-colors text-left">
                <Zap size={18} className="text-tertiary" />
                <span className="flex-1 text-on-surface font-medium">Start Trading Bot</span>
                <span className="text-[10px] text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border border-primary/20">ALT + 1</span>
              </button>
              <button className="w-full flex items-center gap-4 px-4 py-3 rounded group hover:bg-surface-bright transition-colors text-left">
                <History size={18} className="text-on-surface-variant" />
                <span className="flex-1 text-on-surface font-medium">Export Audit Log</span>
                <span className="text-[10px] text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border border-primary/20">ALT + 2</span>
              </button>
              <button className="w-full flex items-center gap-4 px-4 py-3 rounded group hover:bg-error/10 transition-colors text-left">
                <AlertTriangle size={18} className="text-error" />
                <span className="flex-1 text-error font-bold">Emergency Kill-Switch</span>
                <span className="text-[10px] text-error font-bold bg-error/10 px-2 py-0.5 rounded border border-error/20">ALT+SHIFT+X</span>
              </button>
            </div>
          </div>

          <div className="mt-6 border-t border-outline-variant/10 pt-4">
            <h3 className="px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2">
              <Cpu size={14} />
              AI Suggestions
            </h3>
            <div className="space-y-0.5">
              <button className="w-full flex items-center gap-4 px-4 py-3 rounded group hover:bg-primary/5 transition-colors text-left">
                <TrendingUp size={18} className="text-tertiary" />
                <div>
                  <div className="text-on-surface font-medium">Optimize Gold Reversion Strategy</div>
                  <div className="text-[10px] text-on-surface-variant uppercase font-bold">AI detected 12% potential slippage reduction</div>
                </div>
              </button>
              <button className="w-full flex items-center gap-4 px-4 py-3 rounded group hover:bg-primary/5 transition-colors text-left">
                <ShieldCheck size={18} className="text-primary" />
                <div>
                  <div className="text-on-surface font-medium">Update Risk Policy: Volatility Spike</div>
                  <div className="text-[10px] text-on-surface-variant uppercase font-bold">AI recommends tightening stop-loss by 0.5%</div>
                </div>
              </button>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest/50 px-5 py-3 border-t border-outline-variant/10 flex justify-between items-center">
          <div className="flex gap-4 text-[10px] text-on-surface-variant uppercase tracking-wider">
            <span className="flex items-center gap-1"><ChevronRight size={12} className="rotate-90" /> Navigate</span>
            <span className="flex items-center gap-1"><Zap size={12} /> Select</span>
          </div>
          <div className="text-[10px] text-primary/60 font-bold tracking-widest uppercase">AURUM Intelligence Engine v4</div>
        </div>
      </motion.div>
    </div>
  );
};

// --- Screen Implementations ---

const DashboardScreen = ({ isBotRunning, setIsBotRunning }: { isBotRunning: boolean, setIsBotRunning: (b: boolean) => void }) => (
  <div className="space-y-8">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="font-headline text-4xl font-extrabold tracking-tighter text-on-surface">Executive Command</h1>
        <p className="text-on-surface-variant font-medium">System Integrity: <span className="text-tertiary">Optimal</span></p>
      </div>
      <div className="flex gap-3">
        <button 
          onClick={() => setIsBotRunning(!isBotRunning)}
          className={cn(
            "font-bold px-6 py-2.5 rounded-sm shadow-lg transition-all flex items-center gap-2",
            isBotRunning ? "bg-error-container text-on-error-container" : "bg-gradient-to-b from-primary to-primary-container text-on-primary hover:brightness-110"
          )}
        >
          {isBotRunning ? <Pause size={16} /> : <Play size={16} />}
          {isBotRunning ? "Stop Bot" : "Start Bot"}
        </button>
        <button className="bg-surface-container-high text-on-surface font-bold px-6 py-2.5 rounded-sm hover:bg-surface-bright transition-all">Emergency Kill</button>
      </div>
    </header>

    <div className="grid grid-cols-12 gap-6">
      <section className="col-span-12 lg:col-span-8 glass-panel p-8 rounded-lg border border-outline-variant/10 flex flex-col justify-between min-h-[320px] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="relative z-10">
          <span className="text-on-surface-variant text-sm font-medium uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span> Total Managed Equity
          </span>
          <div className="font-headline text-6xl font-extrabold mt-2 tabular tracking-tighter text-on-surface">$2,485,022.12</div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={[
              { name: '1', value: 2400000 },
              { name: '2', value: 2420000 },
              { name: '3', value: 2410000 },
              { name: '4', value: 2450000 },
              { name: '5', value: 2430000 },
              { name: '6', value: 2470000 },
              { name: '7', value: 2485022 },
            ]}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f2ca50" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#f2ca50" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="value" stroke="#f2ca50" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-3 gap-12 mt-8 pt-8 border-t border-outline-variant/10 relative z-10">
          <div>
            <div className="text-xs text-on-surface-variant font-medium mb-1">Today's PnL</div>
            <div className="text-2xl font-bold text-tertiary tabular flex items-center gap-1">
              +$12,402.10
              <span className="text-xs bg-tertiary/10 px-1.5 py-0.5 rounded ml-1">0.50%</span>
            </div>
          </div>
          <div>
            <div className="text-xs text-on-surface-variant font-medium mb-1">Open Exposure</div>
            <div className="text-2xl font-bold text-on-surface tabular">$420,000.00</div>
          </div>
          <div>
            <div className="text-xs text-on-surface-variant font-medium mb-1">Risk Utilization</div>
            <div className="text-2xl font-bold text-primary tabular">15.0%</div>
          </div>
        </div>
      </section>

      <section className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-surface-container-low p-6 rounded-lg flex flex-col gap-6">
          <div className="bg-surface-container-lowest p-5 rounded border border-outline-variant/5">
            <div className="text-xs text-on-surface-variant mb-4 font-bold uppercase tracking-widest">Max Drawdown Control</div>
            <div className="relative h-2 bg-surface-container rounded-full overflow-hidden">
              <div className="absolute left-0 top-0 h-full bg-primary w-[12%]"></div>
            </div>
            <div className="flex justify-between mt-3">
              <span className="text-2xl font-bold tabular text-on-surface">1.2%</span>
              <span className="text-xs text-on-surface-variant">Limit: 5.0%</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-surface-container rounded hover:bg-surface-container-high transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-tertiary" size={18} />
                <div>
                  <div className="text-sm font-bold text-on-surface">OANDA Connection</div>
                  <div className="text-[10px] text-on-surface-variant uppercase">Online & Verified</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-on-surface tabular">12ms</div>
                <div className="text-[10px] text-tertiary font-bold uppercase">Stable</div>
              </div>
            </div>
            <div className="flex justify-between items-center p-4 bg-surface-container rounded hover:bg-surface-container-high transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-tertiary" size={18} />
                <div>
                  <div className="text-sm font-bold text-on-surface">IBKR Connection</div>
                  <div className="text-[10px] text-on-surface-variant uppercase">Institutional Direct</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-on-surface tabular">8ms</div>
                <div className="text-[10px] text-tertiary font-bold uppercase">Stable</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-low p-6 rounded-lg">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6 flex justify-between items-center">
            Recent Activity
            <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded">Live</span>
          </h3>
          <div className="space-y-4">
            {[
              { type: 'trade', msg: 'AURUM_GOLD executed BUY 2.0 Lots XAU/USD', time: '2m ago', color: 'text-tertiary' },
              { type: 'risk', msg: 'Daily Loss Limit updated to $50,000', time: '15m ago', color: 'text-primary' },
              { type: 'system', msg: 'Weekly performance report generated', time: '1h ago', color: 'text-on-surface-variant' },
              { type: 'trade', msg: 'SCALPER_PRO closed position +$1,240.00', time: '2h ago', color: 'text-tertiary' }
            ].map((item, i) => (
              <div key={i} className="flex gap-3 items-start group cursor-pointer">
                <div className={cn("w-1.5 h-1.5 rounded-full mt-1.5 shrink-0", item.color.replace('text-', 'bg-'))}></div>
                <div>
                  <p className="text-xs text-on-surface font-medium leading-relaxed group-hover:text-primary transition-colors">{item.msg}</p>
                  <span className="text-[10px] text-on-surface-variant uppercase font-bold">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors border-t border-outline-variant/10 pt-4">View Full Audit Log</button>
        </div>
      </section>

      <section className="col-span-12 lg:col-span-6 bg-surface-container p-6 rounded-lg">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-on-surface font-headline font-bold uppercase text-xs tracking-widest">Active Strategies</h3>
          <MoreHorizontal className="text-on-surface-variant cursor-pointer" size={18} />
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded border border-outline-variant/5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded bg-tertiary/10 flex items-center justify-center text-tertiary">
                <TrendingUp size={20} />
              </div>
              <div>
                <div className="text-sm font-bold text-on-surface">Gold Mean Reversion</div>
                <div className="text-[10px] text-on-surface-variant uppercase">XAU/USD · 15m Timeframe</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm font-bold text-tertiary">+$4,210.00</div>
                <div className="text-[10px] text-on-surface-variant italic">Active Now</div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-tertiary/10 text-tertiary border border-tertiary/20">RUNNING</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded border border-outline-variant/5 opacity-60">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded bg-on-surface-variant/10 flex items-center justify-center text-on-surface-variant">
                <Zap size={20} />
              </div>
              <div>
                <div className="text-sm font-bold text-on-surface">London Breakout</div>
                <div className="text-[10px] text-on-surface-variant uppercase">GBP/USD · 5m Timeframe</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm font-bold text-on-surface-variant">$0.00</div>
                <div className="text-[10px] text-on-surface-variant italic">Wait for Session</div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-surface-variant text-on-surface-variant border border-outline-variant/20">PAUSED</span>
            </div>
          </div>
        </div>
      </section>

      <section className="col-span-12 lg:col-span-3 bg-surface-container p-6 rounded-lg">
        <h3 className="text-on-surface font-headline font-bold uppercase text-xs tracking-widest mb-6">Market Regime</h3>
        <div className="flex flex-col items-center justify-center text-center h-[180px]">
          <div className="w-20 h-20 rounded-full border-4 border-outline-variant/20 flex items-center justify-center relative">
            <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin duration-[3000ms]"></div>
            <BarChart3 className="text-primary" size={32} />
          </div>
          <div className="mt-4">
            <div className="text-lg font-bold text-on-surface">XAU/USD</div>
            <div className="text-xs text-primary font-medium uppercase tracking-widest">Range Bound</div>
            <div className="text-[10px] text-on-surface-variant mt-1 uppercase">Low Volatility Detected</div>
          </div>
        </div>
      </section>

      <section className="col-span-12 lg:col-span-3 bg-surface-container p-6 rounded-lg">
        <h3 className="text-on-surface font-headline font-bold uppercase text-xs tracking-widest mb-6">System Alerts</h3>
        <div className="flex flex-col items-center justify-center h-[180px] text-on-surface-variant">
          <CheckCircle2 className="text-tertiary opacity-40 mb-3" size={48} />
          <p className="text-xs font-bold uppercase tracking-widest">No critical alerts</p>
          <p className="text-[10px] opacity-60 uppercase mt-1">All parameters within range</p>
        </div>
      </section>
    </div>

    <footer className="mt-12 pt-8 border-t border-outline-variant/10 flex justify-between items-center text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-bold">
      <div className="flex gap-8">
        <span>System Uptime: 99.998%</span>
        <span>Kernel Version: 4.2.0-GOLD</span>
        <span>London Node: Active</span>
      </div>
      <div>© 2024 AURUM FX INSTITUTIONAL SOLUTIONS</div>
    </footer>
  </div>
);

const MarketsScreen = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8 space-y-6">
        <div className="bg-surface-container-low p-6 rounded-lg obsidian-gradient border border-outline-variant/10">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded bg-primary-container/10 flex items-center justify-center text-primary">
                <TrendingUp size={32} />
              </div>
              <div>
                <h1 className="font-headline text-2xl font-extrabold text-on-surface tracking-tight">XAU / USD</h1>
                <p className="text-on-surface-variant text-sm font-medium">Spot Gold / US Dollar</p>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold uppercase tracking-wider rounded border border-tertiary/20">London Open</div>
              <div className="px-3 py-1 bg-surface-container-highest text-on-surface-variant text-[10px] font-bold uppercase tracking-wider rounded">Range Regime</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px bg-outline-variant/15 p-px mb-6">
            <div className="bg-surface-dim p-6 flex flex-col items-center">
              <span className="text-on-surface-variant text-[10px] uppercase font-bold tracking-widest mb-1">Bid Price</span>
              <div className="font-headline text-5xl font-black tabular tracking-tighter text-on-surface">1850.42</div>
              <div className="flex items-center gap-1 text-tertiary text-xs mt-2 font-bold">
                <ArrowUpRight size={14} />
                <span>+0.04% Today</span>
              </div>
            </div>
            <div className="bg-surface-dim p-6 flex flex-col items-center">
              <span className="text-on-surface-variant text-[10px] uppercase font-bold tracking-widest mb-1">Ask Price</span>
              <div className="font-headline text-5xl font-black tabular tracking-tighter text-on-surface">1850.44</div>
              <div className="flex items-center gap-1 text-on-surface-variant text-xs mt-2 font-bold">
                <Activity size={14} />
                <span>Spread: 2.0 pips</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-surface-container-lowest p-3 rounded">
              <p className="text-on-surface-variant text-[10px] uppercase font-bold mb-1">Volatility</p>
              <p className="text-on-surface font-headline font-bold">LOW <span className="text-[10px] text-tertiary opacity-80">(0.8%)</span></p>
            </div>
            <div className="bg-surface-container-lowest p-3 rounded">
              <p className="text-on-surface-variant text-[10px] uppercase font-bold mb-1">ATR (14)</p>
              <p className="text-on-surface font-headline font-bold tabular">12.4</p>
            </div>
            <div className="bg-surface-container-lowest p-3 rounded">
              <p className="text-on-surface-variant text-[10px] uppercase font-bold mb-1">Liquidity</p>
              <p className="text-on-surface font-headline font-bold">SURPLUS</p>
            </div>
            <div className="bg-surface-container-lowest p-3 rounded">
              <p className="text-on-surface-variant text-[10px] uppercase font-bold mb-1">Daily High/Low</p>
              <p className="text-on-surface font-headline text-xs font-bold tabular">1854.20 / 1848.12</p>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-low p-6 rounded-lg border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-6 text-primary">
            <Cpu size={18} />
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant">AI Market Sentiment</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Sentiment Score</div>
              <div className="flex items-end gap-2">
                <div className="text-3xl font-black text-tertiary">82.4</div>
                <div className="text-[10px] font-bold text-tertiary uppercase mb-1">Bullish</div>
              </div>
              <div className="h-1 bg-surface-container-lowest rounded-full overflow-hidden">
                <div className="h-full bg-tertiary w-[82%]"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">AI Confidence</div>
              <div className="text-3xl font-black text-on-surface">94%</div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase">High Reliability</div>
            </div>
            <div className="space-y-2">
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">AI Reasoning</div>
              <p className="text-[10px] text-on-surface-variant leading-relaxed italic">
                "Strong institutional accumulation detected on 1H timeframe. RSI divergence suggests imminent breakout above 1855 resistance."
              </p>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-high rounded-lg overflow-hidden relative min-h-[400px] border border-outline-variant/5 p-8 flex flex-col">
          <div className="flex justify-between items-center mb-6 relative z-10">
            <div className="flex gap-2">
              {['1M', '5M', '15M', '1H', '4H', '1D'].map(tf => (
                <button key={tf} className={cn(
                  "px-3 py-1 text-[10px] font-bold rounded border transition-all",
                  tf === '1H' ? "bg-primary text-on-primary border-primary" : "text-on-surface-variant border-outline-variant/20 hover:bg-surface-container-high"
                )}>{tf}</button>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></div>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase">Live Feed</span>
              </div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tabular">UTC 12:34:17</div>
            </div>
          </div>
          
          <div className="flex-1 w-full opacity-80 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[
                { time: '09:00', price: 1845.20 },
                { time: '09:15', price: 1846.50 },
                { time: '09:30', price: 1844.80 },
                { time: '09:45', price: 1847.30 },
                { time: '10:00', price: 1849.10 },
                { time: '10:15', price: 1850.42 },
                { time: '10:30', price: 1848.90 },
                { time: '10:45', price: 1851.20 },
                { time: '11:00', price: 1850.44 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} orientation="right" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1919', border: '1px solid rgba(242, 202, 80, 0.2)', borderRadius: '8px' }}
                  itemStyle={{ color: '#f2ca50', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="price" stroke="#f2ca50" fill="rgba(242, 202, 80, 0.05)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, #4d4635 1px, transparent 1px)", backgroundSize: "40px 40px", opacity: 0.1 }}></div>
          
          <div className="absolute bottom-0 left-0 w-full h-10 bg-surface-container-lowest/80 backdrop-blur border-t border-outline-variant/10 flex items-center px-4 justify-between z-20">
            <div className="flex gap-4 items-center">
              <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Active Indicators:</span>
              <span className="text-[10px] text-primary font-bold">EMA(20,50,200)</span>
              <span className="text-[10px] text-primary font-bold">VWAP</span>
            </div>
            <div className="flex gap-3">
              <BarChart3 size={14} className="text-on-surface-variant cursor-pointer hover:text-primary transition-colors" />
              <Activity size={14} className="text-on-surface-variant cursor-pointer hover:text-primary transition-colors" />
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="surface-container rounded-lg p-5 border border-outline-variant/10 bg-surface-container">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-4">Core FX Correlates</h3>
          <div className="space-y-4">
            {[
              { pair: 'EUR / USD', change: '+0.12%', price: '1.0842', color: 'text-tertiary' },
              { pair: 'GBP / USD', change: '-0.08%', price: '1.2654', color: 'text-error' },
              { pair: 'USD / JPY', change: '0.00%', price: '149.21', color: 'text-on-surface-variant' }
            ].map((item) => (
              <div key={item.pair} className="bg-surface-container-lowest p-3 rounded flex items-center justify-between group hover:bg-surface-container-high transition-colors cursor-pointer">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-on-surface">{item.pair}</span>
                  <span className={cn("text-[10px] font-bold tabular", item.color)}>{item.change}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-headline font-bold tabular">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface-container rounded-lg p-5 border border-outline-variant/10">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6">Global Sessions</h3>
          <div className="space-y-6">
            <div className="relative pl-6 border-l-2 border-tertiary">
              <div className="absolute -left-1.5 top-0 w-2.5 h-2.5 rounded-full bg-tertiary shadow-[0_0_8px_rgba(116,197,112,0.6)]"></div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-on-surface">London</span>
                <span className="text-[10px] px-2 py-0.5 bg-tertiary/20 text-tertiary rounded font-bold uppercase">Active</span>
              </div>
              <div className="w-full bg-surface-container-lowest h-1 rounded-full overflow-hidden">
                <div className="bg-tertiary h-full w-2/3"></div>
              </div>
            </div>
            <div className="relative pl-6 border-l-2 border-outline-variant/30">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-on-surface-variant">New York</span>
                <span className="text-[10px] text-on-surface-variant/40 font-bold uppercase">Opens in 2h</span>
              </div>
              <div className="w-full bg-surface-container-lowest h-1 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 rounded-lg p-5 border border-primary/20">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={18} className="text-primary" />
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary">Swift Order</h3>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-[#2a2a2a] hover:bg-[#3a3939] py-4 rounded flex flex-col items-center justify-center gap-1 transition-all active:scale-95 group">
                <span className="text-error font-headline font-black text-lg group-hover:scale-110 transition-transform">SELL</span>
                <span className="text-[10px] text-on-surface-variant font-bold tabular">1850.42</span>
              </button>
              <button className="bg-primary hover:bg-primary-container py-4 rounded flex flex-col items-center justify-center gap-1 transition-all active:scale-95 group">
                <span className="text-on-primary font-headline font-black text-lg group-hover:scale-110 transition-transform">BUY</span>
                <span className="text-on-primary/70 text-[10px] font-bold tabular">1850.44</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const AnalyticsScreen = () => (
  <div className="space-y-8">
    <div className="flex justify-between items-end">
      <div>
        <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface uppercase">Performance Analytics</h1>
        <p className="text-on-surface-variant text-sm mt-1 uppercase tracking-widest font-medium">Institutional Vault / AURUM FX</p>
      </div>
      <div className="flex glass-panel rounded-full p-1 border border-outline-variant/20">
        {['30D', '90D', '1Y', 'ALL-TIME'].map(t => (
          <button key={t} className={cn(
            "px-4 py-1.5 text-xs font-bold rounded-full transition-all",
            t === '90D' ? "bg-surface-bright text-primary shadow-inner" : "text-on-surface-variant hover:text-on-surface"
          )}>{t}</button>
        ))}
      </div>
    </div>

    <section className="obsidian-gradient rounded-xl p-8 relative overflow-hidden border border-outline-variant/10 shadow-2xl min-h-[400px]">
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div>
          <div className="text-on-surface-variant text-xs uppercase tracking-[0.2em] font-bold">Total Equity</div>
          <div className="text-5xl font-headline font-extrabold text-on-surface tabular mt-1">$1,248,392.14</div>
          <div className="flex items-center mt-2 text-tertiary font-bold text-sm">
            <TrendingUp size={16} className="mr-1" />
            +12.4% Rolling 90d
          </div>
        </div>
        <div className="flex gap-8">
          <div className="text-right">
            <div className="text-[10px] text-on-surface-variant uppercase font-bold">Realized PnL</div>
            <div className="text-lg font-bold text-on-surface tabular">+$142,400.00</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-on-surface-variant uppercase font-bold">Unrealized PnL</div>
            <div className="text-lg font-bold text-primary tabular">+$12,840.45</div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full h-64 opacity-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={[
            { date: 'Jan', value: 1000000 },
            { date: 'Feb', value: 1050000 },
            { date: 'Mar', value: 1030000 },
            { date: 'Apr', value: 1100000 },
            { date: 'May', value: 1150000 },
            { date: 'Jun', value: 1120000 },
            { date: 'Jul', value: 1180000 },
            { date: 'Aug', value: 1210000 },
            { date: 'Sep', value: 1248392 },
          ]}>
            <defs>
              <linearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f2ca50" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f2ca50" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip 
              contentStyle={{ backgroundColor: '#1a1919', border: '1px solid rgba(242, 202, 80, 0.2)', borderRadius: '8px' }}
              itemStyle={{ color: '#f2ca50', fontWeight: 'bold' }}
            />
            <Area type="monotone" dataKey="value" stroke="#f2ca50" fillOpacity={1} fill="url(#analyticsGrad)" strokeWidth={3} dot={{ r: 4, fill: '#f2ca50' }} activeDot={{ r: 6, stroke: '#000', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>

    <div className="grid grid-cols-4 gap-4">
      {[
        { label: 'Sharpe Ratio', value: '2.41', status: 'Exceptional Efficiency', color: 'border-primary' },
        { label: 'Max Drawdown', value: '4.12%', status: 'Institutional Risk Limit', color: 'border-error', valColor: 'text-error' },
        { label: 'Win Rate', value: '68.4%', status: 'Above Target', color: 'border-tertiary' },
        { label: 'Avg R Multiple', value: '1.85', status: 'Per Winning Trade', color: 'border-on-surface-variant' }
      ].map((stat) => (
        <div key={stat.label} className={cn("bg-surface-container-low p-5 rounded-lg border-l-4", stat.color)}>
          <div className="text-on-surface-variant text-[10px] uppercase font-black tracking-widest mb-1">{stat.label}</div>
          <div className={cn("text-3xl font-headline font-extrabold tabular", stat.valColor || "text-on-surface")}>{stat.value}</div>
          <div className="text-[10px] text-on-surface-variant mt-2 font-bold uppercase">{stat.status}</div>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8 bg-surface-container p-6 rounded-xl border border-outline-variant/10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant">AI Predictive Forecast (90D)</h3>
          <div className="flex items-center gap-2 text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded font-bold uppercase tracking-widest">
            <Activity size={12} />
            Neural Projection
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={[
              { date: 'Oct', actual: 1248392, predicted: 1248392 },
              { date: 'Nov', predicted: 1285000 },
              { date: 'Dec', predicted: 1320000 },
              { date: 'Jan', predicted: 1380000 },
              { date: 'Feb', predicted: 1450000 },
            ]}>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1919', border: '1px solid rgba(242, 202, 80, 0.2)', borderRadius: '8px' }}
                itemStyle={{ color: '#f2ca50', fontWeight: 'bold' }}
              />
              <Line type="monotone" dataKey="actual" stroke="#f2ca50" strokeWidth={3} dot={{ r: 4, fill: '#f2ca50' }} />
              <Line type="monotone" dataKey="predicted" stroke="#f2ca50" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4, fill: '#f2ca50', opacity: 0.5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-4 bg-surface-container p-6 rounded-xl border border-outline-variant/10">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6">AI Confidence Score</h3>
        <div className="flex flex-col items-center justify-center h-full pb-8">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-outline-variant/10" />
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={440} strokeDashoffset={440 * (1 - 0.88)} className="text-primary" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-headline font-extrabold text-on-surface">88%</span>
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">High Confidence</span>
            </div>
          </div>
          <p className="text-[10px] text-on-surface-variant mt-6 text-center leading-relaxed uppercase font-bold tracking-widest">
            Based on current alpha decay and market volatility vectors.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const RiskHubScreen = () => {
  const [policies, setPolicies] = useState([
    { title: 'Daily Loss Limit', category: 'Capital Protection', value: '$50,000', color: 'primary', active: true },
    { title: 'Max Drawdown', category: 'Hard Stop Strategy', value: '5.0%', color: 'error', active: true },
    { title: 'Position Size Limits', category: 'Execution Limit', value: '10 Lots', color: 'primary', active: false },
    { title: 'Spread Protection', category: 'Market Quality', value: '1.5 Pips', color: 'primary', active: true }
  ]);

  const [aiInsights, setAiInsights] = useState([
    "Current volatility in XAU/USD suggests increasing Spread Protection to 2.0 Pips.",
    "Aggregate exposure is approaching 85% of Daily Loss Limit. Consider scaling down positions.",
    "Max Drawdown policy is highly restrictive for current market regime. Suggest 6.5% buffer."
  ]);

  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="font-headline text-4xl font-extrabold tracking-tighter text-on-surface uppercase">Risk Management Hub</h1>
          <p className="text-on-surface-variant font-medium text-sm">Real-time institutional-grade policy orchestration and capital protection.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-low px-6 py-4 rounded-xl flex items-center gap-4 border border-outline-variant/10">
            <div>
              <div className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-1">Weekend Lock</div>
              <div className="text-tertiary font-bold flex items-center gap-2">
                <Lock size={14} />
                ARMED
              </div>
            </div>
          </div>
          <button className="bg-error-container text-on-error-container px-8 py-4 rounded-xl font-bold flex items-center gap-3 hover:brightness-110 transition-all shadow-2xl shadow-error/20 group">
            <AlertTriangle size={20} className="group-hover:scale-110 transition-transform" />
            GLOBAL KILL SWITCH
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Current Daily Loss', value: '-$12,402.50', usage: '24.8%', icon: BarChart3, color: 'primary' },
              { label: 'Max Equity Drawdown', value: '4.12%', usage: '82.4%', icon: TrendingUp, color: 'error', valColor: 'text-error' },
              { label: 'Aggregate Position Size', value: '3.5 Lots', usage: '35%', icon: Zap, color: 'tertiary' }
            ].map((card) => (
              <div key={card.label} className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 relative overflow-hidden group">
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div className="p-3 bg-surface-container-lowest rounded-lg">
                    <card.icon className={cn(card.color === 'primary' ? 'text-primary' : card.color === 'error' ? 'text-error' : 'text-tertiary')} size={24} />
                  </div>
                  <span className="text-[10px] font-bold text-on-surface-variant bg-surface-container-lowest px-2 py-1 rounded uppercase">Live Metrics</span>
                </div>
                <div className="text-on-surface-variant text-sm font-semibold mb-1">{card.label}</div>
                <div className={cn("text-4xl font-headline font-black tabular mb-6", card.valColor || "text-on-surface")}>{card.value}</div>
                <div className="space-y-3 relative z-10">
                  <div className="flex justify-between text-xs">
                    <span className="text-on-surface-variant uppercase font-bold tracking-widest">Threshold Usage</span>
                    <span className="text-on-surface font-bold tabular">{card.usage}</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-lowest rounded-full overflow-hidden">
                    <div className={cn("h-full transition-all duration-1000", card.color === 'primary' ? 'bg-primary' : card.color === 'error' ? 'bg-error' : 'bg-tertiary')} style={{ width: card.usage }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-6 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span>
              Active Policy Controls
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {policies.map((policy, idx) => (
                <div key={policy.title} 
                  onClick={() => {
                    const newPolicies = [...policies];
                    newPolicies[idx].active = !newPolicies[idx].active;
                    setPolicies(newPolicies);
                  }}
                  className={cn(
                  "bg-surface-container p-5 rounded-xl border-l-2 shadow-lg hover:bg-surface-bright transition-all cursor-pointer group",
                  policy.color === 'primary' ? 'border-primary' : 'border-error'
                )}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className={cn("text-[10px] font-bold uppercase tracking-widest mb-1", policy.color === 'primary' ? 'text-primary' : 'text-error')}>{policy.category}</div>
                      <h3 className="text-lg font-bold text-on-surface">{policy.title}</h3>
                    </div>
                    <div className={cn("w-10 h-6 rounded-full flex items-center px-1 transition-colors", policy.active ? (policy.color === 'primary' ? 'bg-primary/20' : 'bg-error/20') : "bg-surface-container-high")}>
                      <div className={cn("w-4 h-4 rounded-full transition-transform", policy.active ? (policy.color === 'primary' ? 'bg-primary' : 'bg-error') : "bg-on-surface-variant", policy.active ? "translate-x-4" : "translate-x-0")}></div>
                    </div>
                  </div>
                  <div className="bg-surface-container-lowest p-4 rounded-lg mb-4 flex justify-between items-center">
                    <span className="text-on-surface-variant text-sm font-medium">Target Threshold</span>
                    <span className="text-on-surface font-black tabular font-headline">{policy.value}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                    <History size={12} />
                    Last changed 14 days ago by Admin
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 text-primary rounded">
                <Cpu size={20} />
              </div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant">AI Risk Insights</h3>
            </div>
            
            <div className="space-y-4">
              {aiInsights.map((insight, i) => (
                <div key={i} className="p-4 bg-surface-container-lowest rounded border-l-2 border-primary/30 flex gap-3 group hover:bg-surface-bright transition-all">
                  <div className="mt-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                  </div>
                  <p className="text-[11px] text-on-surface leading-relaxed font-medium">{insight}</p>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-8 py-3 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded hover:bg-primary/20 transition-all flex items-center justify-center gap-2">
              <Activity size={14} />
              Recalculate Risk Vectors
            </button>
          </div>

          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6">Exposure by Asset</h3>
            <div className="space-y-6">
              {[
                { asset: 'XAU/USD', exposure: 65, color: 'bg-tertiary' },
                { asset: 'EUR/USD', exposure: 20, color: 'bg-primary' },
                { asset: 'GBP/USD', exposure: 15, color: 'bg-surface-container-highest' }
              ].map(item => (
                <div key={item.asset} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-on-surface">{item.asset}</span>
                    <span className="text-on-surface-variant">{item.exposure}%</span>
                  </div>
                  <div className="w-full h-1 bg-surface-container-lowest rounded-full overflow-hidden">
                    <div className={cn("h-full", item.color)} style={{ width: `${item.exposure}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BotOperatorScreen = ({ isBotRunning, setIsBotRunning }: { isBotRunning: boolean, setIsBotRunning: (b: boolean) => void }) => {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface uppercase">Bot Operator</h1>
          <p className="text-on-surface-variant text-sm font-medium uppercase tracking-widest">Autonomous Execution Engine v4.2</p>
        </div>
        <div className="flex gap-4">
          <button 
            className="bg-surface-container-high text-primary px-6 py-3 rounded-sm font-bold flex items-center gap-2 hover:bg-surface-bright transition-all border border-primary/20"
          >
            <Cpu size={18} />
            AI OPTIMIZE
          </button>
          <button 
            onClick={() => setIsBotRunning(!isBotRunning)}
            className={cn(
              "px-8 py-3 rounded-sm font-bold flex items-center gap-3 transition-all",
              isBotRunning ? "bg-error-container text-on-error-container" : "bg-primary text-on-primary"
            )}
          >
            {isBotRunning ? <Pause size={20} /> : <Play size={20} />}
            {isBotRunning ? "STOP ALL BOTS" : "START ALL BOTS"}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6">Active Instances</h3>
            <div className="space-y-3">
              {[
                { name: 'AURUM_GOLD_REVERSION', pair: 'XAU/USD', profit: '+$2,410.00', status: 'RUNNING', color: 'tertiary' },
                { name: 'OBSIDIAN_SCALPER', pair: 'EUR/USD', profit: '-$142.10', status: 'RUNNING', color: 'tertiary' },
                { name: 'BREAKOUT_GBP', pair: 'GBP/USD', profit: '$0.00', status: 'PAUSED', color: 'on-surface-variant' }
              ].map((bot) => (
                <div key={bot.name} className="bg-surface-container-lowest p-4 rounded border border-outline-variant/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-2 h-2 rounded-full animate-pulse", bot.status === 'RUNNING' ? "bg-tertiary" : "bg-on-surface-variant")}></div>
                    <div>
                      <div className="text-sm font-bold text-on-surface">{bot.name}</div>
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold">{bot.pair}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold">Session PnL</div>
                      <div className={cn("text-sm font-bold tabular", bot.profit.startsWith('+') ? "text-tertiary" : bot.profit.startsWith('-') ? "text-error" : "text-on-surface")}>{bot.profit}</div>
                    </div>
                    <button className="p-2 hover:bg-surface-container-high rounded transition-colors">
                      <Settings size={16} className="text-on-surface-variant" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6">Execution Logs</h3>
            <div className="bg-surface-dim p-4 rounded font-mono text-[11px] space-y-1 h-64 overflow-y-auto no-scrollbar border border-outline-variant/5">
              <p className="text-on-surface-variant/40">[12:34:12] <span className="text-primary">SYSTEM:</span> Initializing AURUM_GOLD_REVERSION...</p>
              <p className="text-on-surface-variant/40">[12:34:14] <span className="text-tertiary">SIGNAL:</span> XAU/USD Mean Reversion detected at 1850.42</p>
              <p className="text-on-surface-variant/40">[12:34:15] <span className="text-primary">EXECUTION:</span> Market Buy 2.0 Lots XAU/USD @ 1850.44</p>
              <p className="text-on-surface-variant/40">[12:34:15] <span className="text-tertiary">SUCCESS:</span> Order #829102 filled (IBKR)</p>
              <p className="text-on-surface-variant/40">[12:35:01] <span className="text-on-surface-variant">HEARTBEAT:</span> All systems nominal.</p>
              <p className="text-on-surface-variant/40">[12:35:10] <span className="text-tertiary">SIGNAL:</span> EUR/USD Scalp opportunity detected.</p>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6">Global Bot Health</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                  <span className="text-on-surface-variant">CPU Utilization</span>
                  <span className="text-on-surface">12%</span>
                </div>
                <div className="h-1 bg-surface-container-lowest rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[12%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                  <span className="text-on-surface-variant">Memory Usage</span>
                  <span className="text-on-surface">2.4 GB</span>
                </div>
                <div className="h-1 bg-surface-container-lowest rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[45%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                  <span className="text-on-surface-variant">API Latency</span>
                  <span className="text-on-surface">8ms</span>
                </div>
                <div className="h-1 bg-surface-container-lowest rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary w-[8%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
            <div className="flex items-center gap-2 mb-6 text-primary">
              <Cpu size={18} />
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant">AI Optimization Insights</h3>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Slippage Reduction', value: '1.2 bps', trend: 'Improved' },
                { label: 'Alpha Decay', value: 'Low', trend: 'Stable' },
                { label: 'Execution Speed', value: '8ms', trend: 'Optimal' }
              ].map((insight) => (
                <div key={insight.label} className="flex justify-between items-center p-3 bg-surface-container-lowest rounded border border-outline-variant/5">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{insight.label}</span>
                  <div className="text-right">
                    <div className="text-[10px] font-black uppercase text-on-surface">{insight.value}</div>
                    <div className="text-[8px] font-bold uppercase text-tertiary">{insight.trend}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary/5 p-6 rounded-xl border border-primary/20">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-4">Autonomous Mode</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed mb-6">Bot is currently operating under <span className="text-primary font-bold">Institutional Clearance Level 4</span>. All trades are audited in real-time by the Risk Hub.</p>
            <div className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded border border-outline-variant/10">
              <Shield className="text-primary" size={20} />
              <div>
                <div className="text-[10px] font-bold text-on-surface uppercase">Surgical Precision</div>
                <div className="text-[9px] text-on-surface-variant uppercase">Risk-Adjusted Sizing Active</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AuditLogScreen = () => {
  const [logs, setLogs] = useState([
    { time: '2024-03-27 12:34:15', asset: 'XAU/USD', type: 'BUY', size: '2.00', price: '1850.44', pnl: '+$420.00', status: 'FILLED' },
    { time: '2024-03-27 11:12:01', asset: 'EUR/USD', type: 'SELL', size: '1.50', price: '1.0842', pnl: '-$12.40', status: 'FILLED' },
    { time: '2024-03-27 10:45:32', asset: 'GBP/USD', type: 'BUY', size: '0.50', price: '1.2654', pnl: '+$142.00', status: 'FILLED' },
    { time: '2024-03-27 09:20:11', asset: 'XAU/USD', type: 'SELL', size: '1.00', price: '1848.12', pnl: '+$890.00', status: 'FILLED' },
    { time: '2024-03-27 08:15:00', asset: 'USD/JPY', type: 'BUY', size: '3.00', price: '149.21', pnl: '-$240.00', status: 'FILLED' }
  ]);
  const [search, setSearch] = useState('');

  const filteredLogs = logs.filter(log => 
    log.asset.toLowerCase().includes(search.toLowerCase()) ||
    log.type.toLowerCase().includes(search.toLowerCase()) ||
    log.status.toLowerCase().includes(search.toLowerCase())
  );

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["Timestamp,Asset,Type,Size,Price,PnL,Status", ...filteredLogs.map(l => `${l.time},${l.asset},${l.type},${l.size},${l.price},${l.pnl},${l.status}`)].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `audit_log_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface uppercase">Trade Audit</h1>
          <p className="text-on-surface-variant text-sm font-medium uppercase tracking-widest">Immutable Transaction Ledger</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={16} />
            <input 
              type="text" 
              placeholder="Search logs..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-surface-container-high border border-outline-variant/20 rounded-sm pl-10 pr-4 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary w-64"
            />
          </div>
          <button 
            onClick={handleExport}
            className="bg-surface-container-high text-on-surface px-6 py-2.5 rounded-sm font-bold flex items-center gap-2 hover:bg-surface-bright transition-all"
          >
            <Download size={16} />
            EXPORT CSV
          </button>
        </div>
      </header>

      <div className="bg-surface-container rounded-xl border border-outline-variant/10 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-lowest border-b border-outline-variant/15">
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Timestamp</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Asset</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Type</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Size</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Price</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">PnL</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/5">
            {filteredLogs.map((trade, i) => (
              <tr key={i} className="hover:bg-surface-container-high transition-colors group cursor-default">
                <td className="px-6 py-4 text-xs font-mono text-on-surface-variant">{trade.time}</td>
                <td className="px-6 py-4 text-xs font-bold text-on-surface">{trade.asset}</td>
                <td className="px-6 py-4">
                  <span className={cn("text-[10px] font-black px-2 py-0.5 rounded", trade.type === 'BUY' ? "bg-tertiary/10 text-tertiary" : "bg-error/10 text-error")}>{trade.type}</span>
                </td>
                <td className="px-6 py-4 text-xs font-mono text-on-surface tabular">{trade.size}</td>
                <td className="px-6 py-4 text-xs font-mono text-on-surface tabular">{trade.price}</td>
                <td className={cn("px-6 py-4 text-xs font-bold tabular", trade.pnl.startsWith('+') ? "text-tertiary" : "text-error")}>{trade.pnl}</td>
                <td className="px-6 py-4 text-right">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{trade.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const BrokerScreen = () => (
  <div className="space-y-8">
    <header>
      <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface uppercase">Broker & API Management</h1>
      <p className="text-on-surface-variant text-sm font-medium uppercase tracking-widest">Institutional Gateway Configuration</p>
    </header>

    <div className="grid grid-cols-12 gap-6">
      {[
        { name: 'OANDA Institutional', status: 'Connected', latency: '12ms', type: 'REST/FIX', color: 'tertiary' },
        { name: 'Interactive Brokers', status: 'Connected', latency: '8ms', type: 'TWS API', color: 'tertiary' },
        { name: 'Saxo Bank', status: 'Disconnected', latency: '--', type: 'OpenAPI', color: 'on-surface-variant' }
      ].map((broker) => (
        <div key={broker.name} className="col-span-12 lg:col-span-4 bg-surface-container p-6 rounded-xl border border-outline-variant/10 group hover:border-primary/20 transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded bg-surface-container-lowest flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
              <Globe size={24} />
            </div>
            <div className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest", broker.status === 'Connected' ? "bg-tertiary/10 text-tertiary" : "bg-surface-container-high text-on-surface-variant")}>
              {broker.status}
            </div>
          </div>
          <h3 className="text-lg font-bold text-on-surface mb-1">{broker.name}</h3>
          <p className="text-xs text-on-surface-variant mb-6">{broker.type}</p>
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-outline-variant/10">
            <div>
              <div className="text-[10px] text-on-surface-variant uppercase font-bold mb-1">Latency</div>
              <div className="text-sm font-bold text-on-surface tabular">{broker.latency}</div>
            </div>
            <div>
              <div className="text-[10px] text-on-surface-variant uppercase font-bold mb-1">Environment</div>
              <div className="text-sm font-bold text-primary">LIVE</div>
            </div>
          </div>
          <button className="w-full mt-6 py-2.5 bg-surface-container-high text-on-surface text-xs font-bold uppercase tracking-widest rounded hover:bg-surface-bright transition-all">Configure Gateway</button>
        </div>
      ))}
      
      <button className="col-span-12 lg:col-span-4 border-2 border-dashed border-outline-variant/20 rounded-xl flex flex-col items-center justify-center p-6 gap-3 hover:bg-surface-container transition-all group">
        <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant group-hover:scale-110 transition-transform">
          <Zap size={24} />
        </div>
        <div className="text-center">
          <div className="text-sm font-bold text-on-surface">Add New Broker</div>
          <div className="text-[10px] text-on-surface-variant uppercase font-bold">FIX / REST / WebSocket</div>
        </div>
      </button>
    </div>
  </div>
);

const CreateStrategyModal = ({ isOpen, onClose, onCreate }: { isOpen: boolean, onClose: () => void, onCreate: (s: any) => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    version: 'v1.0.0',
    risk: 'Low',
    status: 'Standby',
    parameters: 'Default'
  });

  if (!isOpen) return null;

  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newStrat = {
      ...formData,
      winRate: '0%',
      profit: '$0.0',
      sharpe: '0.0',
      drawdown: '0.0%',
      history: [0, 0, 0, 0, 0, 0, 0],
      versionHistory: [
        { version: formData.version, date: new Date().toISOString().split('T')[0], changelog: 'Initial strategy deployment.' }
      ],
      performanceData: {
        '7d': Array.from({ length: 7 }, (_, i) => ({ day: i + 1, pnl: 0, winRate: 0, drawdown: 0 })),
        '30d': Array.from({ length: 30 }, (_, i) => ({ day: i + 1, pnl: 0, winRate: 0, drawdown: 0 })),
        '90d': Array.from({ length: 90 }, (_, i) => ({ day: i + 1, pnl: 0, winRate: 0, drawdown: 0 }))
      }
    };
    onCreate(newStrat);
    onClose();
    setStep(1); // Reset for next time
  };

  const steps = [
    { id: 1, title: 'Identity', icon: Info },
    { id: 2, title: 'Risk', icon: ShieldCheck },
    { id: 3, title: 'Logic', icon: Settings2 },
    { id: 4, title: 'Review', icon: Eye },
  ];

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-surface-container border border-outline-variant/20 rounded-xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-high">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                <Plus size={20} />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-tighter text-on-surface">Initialize Strategy</h2>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Step {step} of {totalSteps}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex w-full h-1 bg-surface-container-highest">
            {steps.map((s) => (
              <div 
                key={s.id} 
                className={cn(
                  "flex-1 transition-all duration-500",
                  step >= s.id ? "bg-primary" : "bg-transparent"
                )}
              />
            ))}
          </div>

          {/* Step Indicators */}
          <div className="flex justify-between px-8 py-4 bg-surface-container-low/30 border-b border-outline-variant/5">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.id} className="flex flex-col items-center gap-1">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center transition-all border",
                    step === s.id ? "bg-primary text-on-primary border-primary shadow-lg shadow-primary/20" : 
                    step > s.id ? "bg-tertiary/20 text-tertiary border-tertiary/30" : 
                    "bg-surface-container-high text-on-surface-variant border-outline-variant/10"
                  )}>
                    {step > s.id ? <CheckCircle2 size={14} /> : <Icon size={14} />}
                  </div>
                  <span className={cn(
                    "text-[8px] font-black uppercase tracking-tighter",
                    step === s.id ? "text-primary" : "text-on-surface-variant"
                  )}>{s.title}</span>
                </div>
              );
            })}
          </div>
          
          <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
            <div className="p-8 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {step === 1 && (
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Strategy Identity</label>
                        <input 
                          required
                          type="text" 
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Obsidian Arbitrage"
                          className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-4 text-on-surface focus:outline-none focus:border-primary transition-all font-medium text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Version Tag</label>
                        <input 
                          required
                          type="text" 
                          value={formData.version}
                          onChange={e => setFormData({ ...formData, version: e.target.value })}
                          className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-4 text-on-surface focus:outline-none focus:border-primary transition-all font-medium text-sm"
                        />
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Risk Architecture</label>
                        <div className="grid grid-cols-3 gap-3">
                          {['Low', 'Medium', 'High'].map((r) => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => setFormData({ ...formData, risk: r })}
                              className={cn(
                                "p-4 rounded border transition-all flex flex-col items-center gap-2",
                                formData.risk === r 
                                  ? "bg-primary/10 border-primary text-primary shadow-lg shadow-primary/5" 
                                  : "bg-surface-container-lowest border-outline-variant/10 text-on-surface-variant hover:border-primary/30"
                              )}
                            >
                              <Shield size={20} />
                              <span className="text-[10px] font-black uppercase tracking-widest">{r}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="p-4 rounded bg-surface-container-lowest border border-outline-variant/10">
                        <p className="text-[10px] text-on-surface-variant leading-relaxed">
                          {formData.risk === 'Low' && "Conservative parameters focused on capital preservation and steady growth."}
                          {formData.risk === 'Medium' && "Balanced approach targeting optimized risk-adjusted returns."}
                          {formData.risk === 'High' && "Aggressive configuration for maximizing alpha in volatile conditions."}
                        </p>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Logic Parameters</label>
                        <textarea 
                          value={formData.parameters}
                          onChange={e => setFormData({ ...formData, parameters: e.target.value })}
                          className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-4 text-on-surface focus:outline-none focus:border-primary transition-all font-medium h-48 resize-none text-sm font-mono"
                          placeholder="JSON or key-value pairs..."
                        />
                      </div>
                      <div className="flex items-center gap-2 text-primary">
                        <Info size={12} />
                        <span className="text-[8px] font-bold uppercase tracking-widest">Supports JSON format for advanced configuration</span>
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Deployment Review</label>
                        <div className="space-y-2">
                          <div className="flex justify-between p-3 rounded bg-surface-container-lowest border border-outline-variant/5">
                            <span className="text-[10px] text-on-surface-variant uppercase font-bold">Strategy</span>
                            <span className="text-[10px] text-on-surface font-black uppercase">{formData.name || 'Unnamed'}</span>
                          </div>
                          <div className="flex justify-between p-3 rounded bg-surface-container-lowest border border-outline-variant/5">
                            <span className="text-[10px] text-on-surface-variant uppercase font-bold">Version</span>
                            <span className="text-[10px] text-on-surface font-black uppercase">{formData.version}</span>
                          </div>
                          <div className="flex justify-between p-3 rounded bg-surface-container-lowest border border-outline-variant/5">
                            <span className="text-[10px] text-on-surface-variant uppercase font-bold">Risk Profile</span>
                            <span className={cn(
                              "text-[10px] font-black uppercase",
                              formData.risk === 'Low' ? "text-tertiary" : formData.risk === 'High' ? "text-error" : "text-primary"
                            )}>{formData.risk}</span>
                          </div>
                          <div className="p-3 rounded bg-surface-container-lowest border border-outline-variant/5">
                            <span className="text-[10px] text-on-surface-variant uppercase font-bold block mb-2">Parameters</span>
                            <div className="text-[10px] text-on-surface font-mono bg-black/20 p-2 rounded truncate">
                              {formData.parameters}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 rounded bg-primary/5 border border-primary/20">
                        <AlertTriangle size={20} className="text-primary shrink-0" />
                        <p className="text-[9px] text-on-surface-variant leading-tight">
                          By deploying this logic, you acknowledge that the strategy will be initialized in <span className="text-primary font-bold">STANDBY</span> mode for safety verification.
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Navigation */}
            <div className="p-6 border-t border-outline-variant/10 bg-surface-container-high flex gap-3">
              {step > 1 ? (
                <button 
                  type="button"
                  onClick={handleBack}
                  className="flex-1 px-6 py-3 rounded bg-surface-container-highest text-on-surface text-[10px] font-black uppercase tracking-widest hover:bg-surface-bright transition-all flex items-center justify-center gap-2"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
              ) : (
                <button 
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 rounded bg-surface-container-highest text-on-surface text-[10px] font-black uppercase tracking-widest hover:bg-surface-bright transition-all"
                >
                  Cancel
                </button>
              )}
              
              {step < totalSteps ? (
                <button 
                  type="button"
                  onClick={handleNext}
                  disabled={step === 1 && !formData.name}
                  className="flex-1 px-6 py-3 rounded bg-primary text-on-primary text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              ) : (
                <button 
                  type="submit"
                  className="flex-1 px-6 py-3 rounded bg-primary text-on-primary text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-primary/20"
                >
                  Deploy Logic
                </button>
              )}
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const EditParametersModal = ({ isOpen, onClose, onSave, strat }: { isOpen: boolean, onClose: () => void, onSave: (params: any) => void, strat: any }) => {
  const [params, setParams] = useState(strat?.parameters || {});

  useEffect(() => {
    if (strat?.parameters) {
      setParams(strat.parameters);
    }
  }, [strat]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(params);
    onClose();
  };

  const updateParam = (key: string, value: string) => {
    setParams({ ...params, [key]: value });
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-surface-container border border-outline-variant/20 rounded-xl w-full max-w-md overflow-hidden shadow-2xl"
        >
          <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-high">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                <Sliders size={20} />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-tighter text-on-surface">Tune Parameters</h2>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{strat.name}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <form onSubmit={handleSave} className="p-8 space-y-6">
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {Object.entries(params).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{key}</label>
                  <input 
                    type="text" 
                    value={value as string}
                    onChange={e => updateParam(key, e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-4 text-on-surface focus:outline-none focus:border-primary transition-all font-medium text-sm"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-3 rounded bg-surface-container-high text-on-surface text-[10px] font-black uppercase tracking-widest hover:bg-surface-bright transition-all"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="flex-1 px-6 py-3 rounded bg-primary text-on-primary text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-primary/20"
              >
                Save Changes
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const BacktestModal = ({ isOpen, onClose, strat }: { isOpen: boolean, onClose: () => void, strat: any }) => {
  const [config, setConfig] = useState({
    startDate: '2026-01-01',
    endDate: '2026-03-27',
    initialCapital: '10000',
    leverage: '10'
  });
  const [isBacktesting, setIsBacktesting] = useState(false);
  const [results, setResults] = useState<any>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!config.startDate) newErrors.startDate = 'Required';
    if (!config.endDate) newErrors.endDate = 'Required';
    if (new Date(config.startDate) >= new Date(config.endDate)) newErrors.endDate = 'Must be after start';
    if (parseFloat(config.initialCapital) <= 0) newErrors.initialCapital = 'Must be > 0';
    if (parseFloat(config.leverage) <= 0) newErrors.leverage = 'Must be > 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const runBacktest = async () => {
    if (!validate()) return;
    setIsBacktesting(true);
    setResults(null);
    
    // Simulate backtest delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Generate simulated results influenced by leverage and strategy
    const riskFactor = strat.risk === 'High' ? 2 : strat.risk === 'Medium' ? 1.2 : 0.8;
    const leverageNum = parseFloat(config.leverage);
    
    const winRate = (55 + Math.random() * 25).toFixed(1);
    const pnl = ((Math.random() * 20 - 5) * riskFactor * (leverageNum / 10)).toFixed(2);
    const sharpe = (0.8 + Math.random() * 2).toFixed(2);
    const drawdown = (2 + Math.random() * 15 * riskFactor).toFixed(1);
    
    const initialCap = parseFloat(config.initialCapital);
    const equityCurve = Array.from({ length: 30 }, (_, i) => {
      const prevY = i === 0 ? initialCap : 0; // placeholder logic
      return { 
        x: i, 
        y: initialCap * (1 + (parseFloat(pnl) / 100) * (i / 30) + (Math.random() * 0.05 - 0.02)),
        drawdown: Math.random() * parseFloat(drawdown)
      };
    });
    
    setResults({
      winRate,
      pnl,
      sharpe,
      drawdown,
      equityCurve,
      trades: Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        type: Math.random() > 0.5 ? 'Long' : 'Short',
        entry: (1.0800 + Math.random() * 0.02).toFixed(4),
        exit: (1.0800 + Math.random() * 0.02).toFixed(4),
        pnl: (Math.random() * 2 - 0.8).toFixed(2) + '%',
        time: `2026-03-${String(10 + i).padStart(2, '0')} ${String(9 + i % 8).padStart(2, '0')}:00`
      }))
    });
    setIsBacktesting(false);
  };

  const handleExportPDF = () => {
    if (!results) return;
    const report = `
AURUM FX VAULT - BACKTEST REPORT
--------------------------------
Strategy: ${strat.name}
Period: ${config.startDate} to ${config.endDate}
Initial Capital: $${config.initialCapital}
Leverage: ${config.leverage}x

SUMMARY METRICS
---------------
Total Return: ${results.pnl}%
Win Rate: ${results.winRate}%
Sharpe Ratio: ${results.sharpe}
Max Drawdown: ${results.drawdown}%

TRADE LOG EXCERPT
-----------------
${results.trades.slice(0, 5).map((t: any) => `[${t.time}] ${t.type} | PnL: ${t.pnl}`).join('\n')}

Generated on: ${new Date().toLocaleString()}
    `;
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backtest_report_${strat.name.toLowerCase().replace(/\s+/g, '_')}.txt`;
    link.click();
  };

  const [activeTab, setActiveTab] = useState<'metrics' | 'trades' | 'drawdown'>('metrics');

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-surface-container border border-outline-variant/20 rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl"
        >
          <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-high">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                <FlaskConical size={20} />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-tighter text-on-surface">Backtest Strategy</h2>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{strat.name}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <div className="p-8 grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5 space-y-6">
              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Configuration</h4>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold text-on-surface-variant uppercase">Start Date</label>
                      <input 
                        type="date" 
                        value={config.startDate}
                        onChange={e => setConfig({ ...config, startDate: e.target.value })}
                        className={cn(
                          "w-full bg-surface-container-lowest border rounded p-2 text-[11px] text-on-surface focus:outline-none focus:border-primary",
                          errors.startDate ? "border-error" : "border-outline-variant/20"
                        )}
                      />
                      {errors.startDate && <p className="text-[8px] text-error font-bold uppercase">{errors.startDate}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold text-on-surface-variant uppercase">End Date</label>
                      <input 
                        type="date" 
                        value={config.endDate}
                        onChange={e => setConfig({ ...config, endDate: e.target.value })}
                        className={cn(
                          "w-full bg-surface-container-lowest border rounded p-2 text-[11px] text-on-surface focus:outline-none focus:border-primary",
                          errors.endDate ? "border-error" : "border-outline-variant/20"
                        )}
                      />
                      {errors.endDate && <p className="text-[8px] text-error font-bold uppercase">{errors.endDate}</p>}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-on-surface-variant uppercase">Initial Capital ($)</label>
                    <input 
                      type="number" 
                      value={config.initialCapital}
                      onChange={e => setConfig({ ...config, initialCapital: e.target.value })}
                      className={cn(
                        "w-full bg-surface-container-lowest border rounded p-2 text-[11px] text-on-surface focus:outline-none focus:border-primary",
                        errors.initialCapital ? "border-error" : "border-outline-variant/20"
                      )}
                    />
                    {errors.initialCapital && <p className="text-[8px] text-error font-bold uppercase">{errors.initialCapital}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-on-surface-variant uppercase">Leverage (x)</label>
                    <input 
                      type="number" 
                      value={config.leverage}
                      onChange={e => setConfig({ ...config, leverage: e.target.value })}
                      className={cn(
                        "w-full bg-surface-container-lowest border rounded p-2 text-[11px] text-on-surface focus:outline-none focus:border-primary",
                        errors.leverage ? "border-error" : "border-outline-variant/20"
                      )}
                    />
                    {errors.leverage && <p className="text-[8px] text-error font-bold uppercase">{errors.leverage}</p>}
                  </div>
                </div>
              </div>
              
              <button 
                onClick={runBacktest}
                disabled={isBacktesting}
                className="w-full bg-primary text-on-primary py-3 rounded font-black text-[10px] uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isBacktesting ? (
                  <>
                    <Activity size={14} className="animate-spin" />
                    Simulating...
                  </>
                ) : (
                  <>
                    <Play size={14} />
                    Run Simulation
                  </>
                )}
              </button>
            </div>

            <div className="col-span-12 md:col-span-7 bg-surface-container-lowest/50 rounded-lg border border-outline-variant/10 p-6 flex flex-col min-h-[400px]">
              {!results && !isBacktesting && (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant mx-auto">
                    <BarChart3 size={32} />
                  </div>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Awaiting Simulation Parameters</p>
                </div>
              )}

              {isBacktesting && (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 w-full max-w-xs mx-auto">
                  <div className="relative w-full h-1 bg-surface-container-high rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ left: '-100%' }}
                      animate={{ left: '100%' }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                      className="absolute top-0 bottom-0 w-1/2 bg-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary animate-pulse">Processing Tick Data</p>
                    <p className="text-[8px] text-on-surface-variant uppercase font-bold tracking-widest">Analyzing {strat.name} Logic</p>
                  </div>
                </div>
              )}

              {results && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full flex flex-col flex-1"
                >
                  <div className="flex gap-4 mb-6 border-b border-outline-variant/10">
                    <button 
                      onClick={() => setActiveTab('metrics')}
                      className={cn(
                        "pb-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2",
                        activeTab === 'metrics' ? "text-primary border-primary" : "text-on-surface-variant border-transparent hover:text-on-surface"
                      )}
                    >
                      Metrics
                    </button>
                    <button 
                      onClick={() => setActiveTab('trades')}
                      className={cn(
                        "pb-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2",
                        activeTab === 'trades' ? "text-primary border-primary" : "text-on-surface-variant border-transparent hover:text-on-surface"
                      )}
                    >
                      Trade Log
                    </button>
                    <button 
                      onClick={() => setActiveTab('drawdown')}
                      className={cn(
                        "pb-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2",
                        activeTab === 'drawdown' ? "text-primary border-primary" : "text-on-surface-variant border-transparent hover:text-on-surface"
                      )}
                    >
                      Drawdown
                    </button>
                    <button 
                      onClick={handleExportPDF}
                      className="ml-auto pb-2 text-[10px] font-black uppercase tracking-widest text-tertiary hover:brightness-110 flex items-center gap-1.5"
                    >
                      <Download size={12} />
                      Export Report
                    </button>
                  </div>

                  {activeTab === 'metrics' && (
                    <div className="space-y-6 flex-1">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-surface-container-high/30 p-4 rounded border border-outline-variant/10">
                          <p className="text-[8px] font-bold text-on-surface-variant uppercase mb-1">Total Return</p>
                          <p className={cn("text-xl font-black tabular-nums", parseFloat(results.pnl) >= 0 ? "text-tertiary" : "text-error")}>
                            {parseFloat(results.pnl) >= 0 ? '+' : ''}{results.pnl}%
                          </p>
                        </div>
                        <div className="bg-surface-container-high/30 p-4 rounded border border-outline-variant/10">
                          <p className="text-[8px] font-bold text-on-surface-variant uppercase mb-1">Win Rate</p>
                          <p className="text-xl font-black text-on-surface tabular-nums">{results.winRate}%</p>
                        </div>
                        <div className="bg-surface-container-high/30 p-4 rounded border border-outline-variant/10">
                          <p className="text-[8px] font-bold text-on-surface-variant uppercase mb-1">Sharpe Ratio</p>
                          <p className="text-xl font-black text-primary tabular-nums">{results.sharpe}</p>
                        </div>
                        <div className="bg-surface-container-high/30 p-4 rounded border border-outline-variant/10">
                          <p className="text-[8px] font-bold text-on-surface-variant uppercase mb-1">Max Drawdown</p>
                          <p className="text-xl font-black text-error tabular-nums">{results.drawdown}%</p>
                        </div>
                      </div>

                      <div className="h-40 w-full bg-surface-container-lowest/30 rounded p-2 border border-outline-variant/5">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={results.equityCurve}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} opacity={0.1} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', fontSize: '10px' }}
                              formatter={(value: any) => [`$${parseFloat(value).toLocaleString()}`, 'Equity']}
                            />
                            <Line 
                              type="monotone" 
                              dataKey="y" 
                              stroke="#00FF00" 
                              strokeWidth={2} 
                              dot={false} 
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  {activeTab === 'drawdown' && (
                    <div className="flex-1 space-y-4">
                      <div className="h-64 w-full bg-surface-container-lowest/30 rounded p-4 border border-outline-variant/5">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={results.equityCurve}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} opacity={0.1} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', fontSize: '10px' }}
                              formatter={(value: any) => [`${parseFloat(value).toFixed(2)}%`, 'Drawdown']}
                            />
                            <Area 
                              type="monotone" 
                              dataKey="drawdown" 
                              stroke="#FF4444" 
                              fill="#FF4444" 
                              fillOpacity={0.2}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                      <p className="text-[10px] text-on-surface-variant uppercase font-bold text-center">Historical Drawdown Analysis</p>
                    </div>
                  )}

                  {activeTab === 'trades' && (
                    <div className="flex-1 overflow-y-auto max-h-[300px] custom-scrollbar pr-2">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="text-[8px] font-black uppercase text-on-surface-variant border-b border-outline-variant/10">
                            <th className="py-2">Time</th>
                            <th className="py-2">Type</th>
                            <th className="py-2 text-right">PnL</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5">
                          {results.trades.map((trade: any) => (
                            <tr key={trade.id} className="text-[10px] font-medium">
                              <td className="py-3 text-on-surface-variant">{trade.time}</td>
                              <td className="py-3">
                                <span className={cn(
                                  "px-1.5 py-0.5 rounded text-[8px] font-black uppercase",
                                  trade.type === 'Long' ? "bg-tertiary/10 text-tertiary" : "bg-primary/10 text-primary"
                                )}>
                                  {trade.type}
                                </span>
                              </td>
                              <td className={cn("py-3 text-right font-bold tabular", trade.pnl.startsWith('+') ? "text-tertiary" : "text-error")}>
                                {trade.pnl}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const StrategyCard = ({ strat, isSelected, onToggle, onUpdate }: { strat: any, isSelected: boolean, onToggle: (name: string) => void, onUpdate?: (name: string, params: any) => void }) => {
  const [showHistory, setShowHistory] = useState(false);
  const [showPerformance, setShowPerformance] = useState(false);
  const [showParameters, setShowParameters] = useState(false);
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('7d');
  const [showConfirm, setShowConfirm] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isBacktestModalOpen, setIsBacktestModalOpen] = useState(false);

  const handleToggleClick = () => {
    if (!isSelected) {
      setShowConfirm(true);
    } else {
      onToggle(strat.name);
    }
  };

  const confirmSelection = () => {
    onToggle(strat.name);
    setShowConfirm(false);
  };

  return (
    <div className={cn(
      "col-span-12 lg:col-span-4 bg-surface-container p-6 rounded-xl border transition-all group relative flex flex-col overflow-hidden",
      isSelected ? "border-primary shadow-lg shadow-primary/5" : "border-outline-variant/10 hover:border-primary/30"
    )}>
      <AnimatePresence>
        {showConfirm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 bg-surface-container/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
              <AlertTriangle size={24} />
            </div>
            <h4 className="text-sm font-bold text-on-surface mb-2 uppercase tracking-tight">Confirm Selection</h4>
            <p className="text-[10px] text-on-surface-variant mb-6 leading-relaxed">
              Are you sure you want to add <span className="text-primary font-bold">{strat.name}</span> to the comparison audit?
            </p>
            <div className="flex gap-3 w-full">
              <button 
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-2 rounded bg-surface-container-high text-on-surface text-[10px] font-bold uppercase tracking-widest hover:bg-surface-bright transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmSelection}
                className="flex-1 px-4 py-2 rounded bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest hover:brightness-110 transition-all"
              >
                Confirm
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onToggle(strat.name)}
            className={cn(
              "w-6 h-6 rounded flex items-center justify-center transition-all border",
              isSelected 
                ? "bg-primary border-primary text-on-primary shadow-lg shadow-primary/20" 
                : "bg-surface-container-lowest border-outline-variant/20 text-on-surface-variant hover:border-primary/30"
            )}
          >
            {isSelected ? <CheckSquare size={14} /> : <Square size={14} />}
          </button>
          <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-primary">
            <Cpu size={20} />
          </div>
          {strat.performanceAlert && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-1.5 px-2 py-1 rounded bg-error/10 text-error border border-error/20"
              title={strat.performanceAlert}
            >
              <ShieldAlert size={14} className="animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-tighter">Alert</span>
            </motion.div>
          )}
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleToggleClick}
            className={cn(
              "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border transition-all",
              isSelected 
                ? "bg-primary text-on-primary border-primary" 
                : "bg-surface-container-high text-on-surface-variant border-outline-variant/20 hover:text-on-surface"
            )}
          >
            {isSelected ? 'SELECTED' : 'COMPARE'}
          </button>
          <div className={cn(
            "flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all shadow-lg",
            strat.status === 'Active' 
              ? "bg-tertiary/20 text-tertiary border-tertiary/40 shadow-tertiary/5" 
              : strat.status === 'Standby'
              ? "bg-primary/20 text-primary border-primary/40 shadow-primary/5"
              : strat.status === 'Error'
              ? "bg-error/20 text-error border-error/40 shadow-error/5"
              : "bg-surface-container-highest text-on-surface-variant border-outline-variant/20"
          )}>
            <span className={cn(
              "w-2 h-2 rounded-full ring-2 ring-offset-1 ring-offset-surface-container",
              strat.status === 'Active' ? "bg-tertiary animate-pulse ring-tertiary/30" : 
              strat.status === 'Standby' ? "bg-primary ring-primary/30" :
              strat.status === 'Error' ? "bg-error animate-pulse ring-error/30" :
              "bg-on-surface-variant ring-transparent"
            )} />
            {strat.status}
          </div>
        </div>
      </div>
      <div className="flex items-baseline gap-2 mb-1">
        <h3 className="text-lg font-bold text-on-surface">{strat.name}</h3>
        <span className="text-[8px] font-black uppercase text-tertiary bg-tertiary/10 px-1.5 py-0.5 rounded border border-tertiary/20">
          Latest
        </span>
      </div>
      <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mb-6">Version {strat.version}</p>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-surface-container-lowest p-3 rounded">
          <div className="text-[9px] text-on-surface-variant uppercase font-bold mb-1">Win Rate</div>
          <div className="flex items-center gap-2">
            <div className="text-sm font-bold text-on-surface tabular">{strat.winRate}</div>
            {strat.performanceAlert && <ArrowDownRight size={12} className="text-error opacity-50" />}
          </div>
        </div>
        <div className="bg-surface-container-lowest p-3 rounded flex items-center justify-between border border-outline-variant/5">
          <div>
            <div className="text-[9px] text-on-surface-variant uppercase font-bold mb-1">Total PnL</div>
            <div className="flex items-center gap-2">
              <div className={cn("text-sm font-bold tabular", strat.profit.startsWith('+') ? "text-tertiary" : "text-error")}>{strat.profit}</div>
              {strat.performanceAlert && <Activity size={12} className="text-error animate-pulse" />}
            </div>
          </div>
          <div className="h-12 w-24 bg-surface-container-highest/30 rounded-md p-1.5 border border-outline-variant/20 shadow-inner group-hover:border-primary/20 transition-colors">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={strat.history.map((v: number, i: number) => ({ v, i }))}>
                <Line 
                  type="monotone" 
                  dataKey="v" 
                  stroke={strat.profit.startsWith('+') ? "#00FF00" : "#FF4444"} 
                  strokeWidth={2.5} 
                  dot={false} 
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-4 border-t border-outline-variant/10 pt-4">
        <button 
          onClick={() => {
            setShowParameters(!showParameters);
            if (showHistory) setShowHistory(false);
            if (showPerformance) setShowPerformance(false);
          }}
          className="w-full flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors mb-2"
        >
          <div className="flex items-center gap-2">
            <Sliders size={12} />
            <span>Strategy Parameters</span>
          </div>
          <ChevronRight size={14} className={cn("transition-transform", showParameters && "rotate-90")} />
        </button>
        
        <AnimatePresence>
          {showParameters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-surface-container-lowest/50 rounded-lg p-3 border border-outline-variant/10 mb-4">
                <div className="grid grid-cols-1 gap-1.5">
                  {strat.parameters && typeof strat.parameters === 'object' ? (
                    Object.entries(strat.parameters).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center p-1.5 rounded bg-surface-container-high/30 border border-outline-variant/5">
                        <span className="text-[8px] font-bold text-on-surface-variant uppercase tracking-wider">{key}</span>
                        <span className="text-[9px] font-black text-primary tabular-nums">{value as string}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-[9px] text-on-surface-variant italic p-1.5">
                      {strat.parameters || 'No parameters defined.'}
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="w-full mt-3 text-[8px] font-black uppercase tracking-widest text-primary hover:text-primary/80 transition-colors flex items-center justify-center gap-1.5 py-1.5 rounded bg-primary/5 border border-primary/10"
                >
                  <Settings2 size={10} />
                  Tune Parameters
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showPerformance && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-6"
          >
            <div className="bg-surface-container-lowest/50 rounded-lg p-4 border border-outline-variant/10">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                  <BarChart3 size={12} />
                  Performance Audit
                </h4>
                <div className="flex gap-1">
                  {(['7d', '30d', '90d'] as const).map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setTimeframe(tf)}
                      className={cn(
                        "px-2 py-0.5 rounded text-[8px] font-bold uppercase transition-all",
                        timeframe === tf ? "bg-primary text-on-primary" : "bg-surface-container-high text-on-surface-variant hover:text-on-surface"
                      )}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={strat.performanceData[timeframe]} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} opacity={0.2} />
                    <XAxis 
                      dataKey="day" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#8E9299', fontSize: 8 }}
                      interval={timeframe === '7d' ? 0 : timeframe === '30d' ? 5 : 15}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#8E9299', fontSize: 8 }}
                      domain={['auto', 'auto']}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', fontSize: '10px', borderRadius: '4px' }}
                      itemStyle={{ padding: '2px 0' }}
                      labelStyle={{ color: '#F27D26', fontWeight: 'bold', marginBottom: '4px' }}
                      labelFormatter={(value) => `Day ${value}`}
                    />
                    <Line type="monotone" dataKey="pnl" stroke="#00FF00" strokeWidth={2} dot={false} name="PnL" animationDuration={1000} />
                    <Line type="monotone" dataKey="winRate" stroke="#F27D26" strokeWidth={1.5} dot={false} name="Win Rate" animationDuration={1000} />
                    <Line type="monotone" dataKey="drawdown" stroke="#FF4444" strokeWidth={1.5} dot={false} name="Drawdown" animationDuration={1000} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 mt-2">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#00FF00]" />
                  <span className="text-[8px] font-bold uppercase text-on-surface-variant">PnL</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#F27D26]" />
                  <span className="text-[8px] font-bold uppercase text-on-surface-variant">Win Rate</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#FF4444]" />
                  <span className="text-[8px] font-bold uppercase text-on-surface-variant">Drawdown</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {showHistory && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-6"
          >
            <div className="bg-surface-container-lowest/50 rounded-lg p-5 border border-outline-variant/10">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2">
                  <History size={12} />
                  Version Control Log
                </h4>
                <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest bg-surface-container-high px-2 py-0.5 rounded">
                  {strat.versionHistory.length} Releases
                </span>
              </div>
              <div className="space-y-6">
                {strat.versionHistory.map((v: any, idx: number) => (
                  <div key={idx} className="relative pl-6 border-l-2 border-outline-variant/10 group/item">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-surface-container border-2 border-outline-variant/20 flex items-center justify-center group-hover/item:border-primary/50 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-on-surface-variant group-hover/item:bg-primary transition-colors" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-black text-on-surface tracking-tight">{v.version}</span>
                        <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest">{v.date}</span>
                      </div>
                      <div className="mt-1">
                        <span className="text-[8px] font-black uppercase tracking-widest text-primary/60 block mb-1">Changelog</span>
                        <p className="text-[11px] text-on-surface-variant leading-relaxed font-medium">
                          {v.changelog}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <EditParametersModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        strat={strat} 
        onSave={(newParams) => onUpdate?.(strat.name, newParams)} 
      />

      <BacktestModal 
        isOpen={isBacktestModalOpen}
        onClose={() => setIsBacktestModalOpen(false)}
        strat={strat}
      />

      <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10 mt-auto">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-on-surface-variant uppercase font-bold">Risk:</span>
          <span className={cn("text-[10px] font-bold uppercase", strat.risk === 'Low' ? "text-tertiary" : strat.risk === 'High' ? "text-error" : "text-primary")}>{strat.risk}</span>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => {
              setShowHistory(!showHistory);
              if (showPerformance) setShowPerformance(false);
              if (showParameters) setShowParameters(false);
            }}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded transition-all border",
              showHistory 
                ? "bg-primary/10 text-primary border-primary/30" 
                : "bg-surface-container-high/50 text-on-surface-variant border-outline-variant/10 hover:text-on-surface hover:border-outline-variant/30"
            )}
            title="Version History"
          >
            <History size={14} />
            <span className="text-[9px] font-black uppercase tracking-widest">History</span>
          </button>
          <button 
            onClick={() => {
              setShowPerformance(!showPerformance);
              if (showHistory) setShowHistory(false);
              if (showParameters) setShowParameters(false);
            }}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded transition-all border",
              showPerformance 
                ? "bg-primary/10 text-primary border-primary/30" 
                : "bg-surface-container-high/50 text-on-surface-variant border-outline-variant/10 hover:text-on-surface hover:border-outline-variant/30"
            )}
            title="Performance Audit"
          >
            <BarChart3 size={14} />
            <span className="text-[9px] font-black uppercase tracking-widest">Audit</span>
          </button>
          <button 
            onClick={() => setIsBacktestModalOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded transition-all border bg-surface-container-high/50 text-on-surface-variant border-outline-variant/10 hover:text-primary hover:border-primary/30"
            title="Run Backtest"
          >
            <FlaskConical size={14} />
            <span className="text-[9px] font-black uppercase tracking-widest">Backtest</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded transition-all border bg-surface-container-high/50 text-on-surface-variant border-outline-variant/10 hover:text-on-surface hover:border-outline-variant/30">
            <Settings size={14} />
            <span className="text-[9px] font-black uppercase tracking-widest">Setup</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const INITIAL_STRATEGIES = [
  { 
    name: 'Gold Mean Reversion', 
    version: 'v4.2.1', 
    status: 'Active', 
    winRate: '68%', 
    profit: '+$14.2k', 
    risk: 'Low', 
    sharpe: '2.1', 
    drawdown: '4.2%', 
    history: [12.1, 12.5, 13.2, 12.8, 13.5, 14.0, 14.2],
    parameters: {
      'MA Period': '20',
      'RSI Threshold': '30/70',
      'Stop Loss': '1.5%',
      'Take Profit': '3.0%',
      'Max Positions': '5'
    },
    versionHistory: [
      { version: 'v4.2.1', date: '2026-03-15', changelog: 'Optimized entry logic for low volatility periods.' },
      { version: 'v4.2.0', date: '2026-02-28', changelog: 'Added multi-timeframe confirmation filters.' },
      { version: 'v4.1.5', date: '2026-01-10', changelog: 'Initial v4 release with improved risk management.' }
    ],
    performanceData: {
      '7d': Array.from({ length: 7 }, (_, i) => ({ day: i + 1, pnl: 12 + Math.random() * 3, winRate: 65 + Math.random() * 5, drawdown: 3 + Math.random() * 2 })),
      '30d': Array.from({ length: 30 }, (_, i) => ({ day: i + 1, pnl: 10 + Math.random() * 10, winRate: 60 + Math.random() * 15, drawdown: 2 + Math.random() * 5 })),
      '90d': Array.from({ length: 90 }, (_, i) => ({ day: i + 1, pnl: 5 + Math.random() * 25, winRate: 55 + Math.random() * 25, drawdown: 1 + Math.random() * 8 }))
    }
  },
  { 
    name: 'Obsidian Scalper', 
    version: 'v2.0.0', 
    status: 'Active', 
    winRate: '62%', 
    profit: '-$1.2k', 
    risk: 'High', 
    sharpe: '1.4', 
    drawdown: '12.5%', 
    history: [0.5, -0.2, -0.8, -1.5, -1.0, -1.4, -1.2],
    parameters: {
      'Scalp Range': '5-10 pips',
      'Entry Logic': 'Momentum',
      'Stop Loss': '5 pips',
      'Take Profit': '8 pips',
      'Max Spread': '1.2'
    },
    versionHistory: [
      { version: 'v2.0.0', date: '2026-03-20', changelog: 'Complete rewrite of the execution engine.' },
      { version: 'v1.8.2', date: '2026-02-05', changelog: 'Fixed slippage calculation bug.' }
    ],
    performanceAlert: 'Significant drawdown detected in last 48h.',
    performanceData: {
      '7d': Array.from({ length: 7 }, (_, i) => ({ day: i + 1, pnl: 0.5 - i * 0.3, winRate: 60 - Math.random() * 10, drawdown: 5 + i * 1.5 })),
      '30d': Array.from({ length: 30 }, (_, i) => ({ day: i + 1, pnl: 2 - i * 0.1, winRate: 65 - Math.random() * 15, drawdown: 3 + i * 0.4 })),
      '90d': Array.from({ length: 90 }, (_, i) => ({ day: i + 1, pnl: 5 - i * 0.05, winRate: 70 - Math.random() * 20, drawdown: 2 + i * 0.1 }))
    }
  },
  { 
    name: 'London Breakout', 
    version: 'v1.5.4', 
    status: 'Standby', 
    winRate: '71%', 
    profit: '+$8.4k', 
    risk: 'Medium', 
    sharpe: '1.8', 
    drawdown: '6.8%', 
    history: [6.5, 6.8, 7.2, 7.5, 7.8, 8.2, 8.4],
    parameters: {
      'Session': 'London',
      'Breakout Level': 'Previous High',
      'Stop Loss': '20 pips',
      'Take Profit': '40 pips',
      'Trailing Stop': '10 pips'
    },
    versionHistory: [
      { version: 'v1.5.4', date: '2026-03-10', changelog: 'Adjusted stop loss parameters for current market conditions.' },
      { version: 'v1.5.0', date: '2026-01-25', changelog: 'Added support for additional currency pairs.' }
    ],
    performanceAlert: 'Volatility spike detected. Risk parameters adjusted.',
    performanceData: {
      '7d': Array.from({ length: 7 }, (_, i) => ({ day: i + 1, pnl: 6.5 + i * 0.3, winRate: 70 + Math.random() * 5, drawdown: 6 + Math.random() * 1 })),
      '30d': Array.from({ length: 30 }, (_, i) => ({ day: i + 1, pnl: 4 + i * 0.2, winRate: 68 + Math.random() * 8, drawdown: 5 + Math.random() * 2 })),
      '90d': Array.from({ length: 90 }, (_, i) => ({ day: i + 1, pnl: 2 + i * 0.1, winRate: 65 + Math.random() * 12, drawdown: 4 + Math.random() * 4 }))
    }
  },
  { 
    name: 'Volatility Arb', 
    version: 'v0.9.2', 
    status: 'Error', 
    winRate: '45%', 
    profit: '-$4.5k', 
    risk: 'High', 
    sharpe: '0.8', 
    drawdown: '18.2%', 
    history: [1.2, 0.8, 0.5, -1.2, -2.5, -3.8, -4.5],
    parameters: {
      'Asset': 'VIX',
      'Strategy': 'Arbitrage',
      'Stop Loss': '5.0%',
      'Take Profit': '10.0%',
      'Max Leverage': '10x'
    },
    versionHistory: [
      { version: 'v0.9.2', date: '2026-03-25', changelog: 'Beta release for volatility arbitrage.' }
    ],
    performanceAlert: 'Critical connection failure to data provider.',
    performanceData: {
      '7d': Array.from({ length: 7 }, (_, i) => ({ day: i + 1, pnl: 1.2 - i * 1, winRate: 50 - i * 5, drawdown: 5 + i * 2 })),
      '30d': Array.from({ length: 30 }, (_, i) => ({ day: i + 1, pnl: 5 - i * 0.3, winRate: 60 - i * 1, drawdown: 3 + i * 0.5 })),
      '90d': Array.from({ length: 90 }, (_, i) => ({ day: i + 1, pnl: 10 - i * 0.15, winRate: 65 - i * 0.5, drawdown: 2 + i * 0.2 }))
    }
  }
];

const AIStrategyGeneratorModal = ({ isOpen, onClose, onGenerate }: { isOpen: boolean, onClose: () => void, onGenerate: (strat: any) => void }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const newStrat = {
      name: prompt.split(' ').slice(0, 2).join(' ') + ' AI',
      version: 'v1.0.0-AI',
      status: 'Standby',
      winRate: (50 + Math.random() * 20).toFixed(1) + '%',
      profit: '+$0.0k',
      risk: Math.random() > 0.5 ? 'Medium' : 'Low',
      sharpe: (1.5 + Math.random()).toFixed(1),
      drawdown: (2 + Math.random() * 5).toFixed(1) + '%',
      history: [0],
      parameters: {
        'AI Confidence': '85%',
        'Neural Depth': '12 Layers',
        'Stop Loss': '1.2%',
        'Take Profit': '2.5%',
        'Risk Model': 'Adaptive'
      },
      versionHistory: [
        { version: 'v1.0.0-AI', date: new Date().toISOString().split('T')[0], changelog: 'AI generated strategy based on prompt: ' + prompt }
      ],
      performanceData: {
        '7d': [], '30d': [], '90d': []
      }
    };

    onGenerate(newStrat);
    setIsGenerating(false);
    onClose();
    setPrompt('');
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
          className="bg-surface-container border border-outline-variant/20 rounded-xl w-full max-w-lg overflow-hidden shadow-2xl"
        >
          <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-high">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                <Cpu size={20} />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-tighter text-on-surface">AI Strategy Generator</h2>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Natural Language to Algorithm</p>
              </div>
            </div>
            <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors">
              <X size={24} />
            </button>
          </div>
          <div className="p-8 space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-primary">Describe your strategy</label>
              <textarea 
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="e.g., A trend-following strategy for Gold using RSI and 200-day EMA with tight risk management..."
                className="w-full h-32 bg-surface-container-lowest border border-outline-variant/20 rounded-lg p-4 text-sm text-on-surface focus:outline-none focus:border-primary resize-none custom-scrollbar"
              />
            </div>
            <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
              <p className="text-[10px] text-primary font-bold uppercase tracking-widest leading-relaxed">
                AURUM AI will analyze your prompt, select optimal indicators, and configure risk parameters for institutional execution.
              </p>
            </div>
            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full bg-primary text-on-primary py-4 rounded font-black text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-xl shadow-primary/20 disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {isGenerating ? (
                <>
                  <Activity size={18} className="animate-spin" />
                  Neural Synthesis in Progress...
                </>
              ) : (
                <>
                  <Zap size={18} />
                  Generate Algorithm
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const StrategiesScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => {
  const [selectedStrats, setSelectedStrats] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Standby' | 'Error'>('All');
  const [sortBy, setSortBy] = useState<'name' | 'profit' | 'winRate' | 'risk'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const [strategies, setStrategies] = useState<any[]>(() => {
    const saved = localStorage.getItem('aurum_strategies');
    return saved ? JSON.parse(saved) : INITIAL_STRATEGIES;
  });

  useEffect(() => {
    localStorage.setItem('aurum_strategies', JSON.stringify(strategies));
  }, [strategies]);

  const toggleSelection = (name: string) => {
    setSelectedStrats(prev => 
      prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
    );
  };

  const filteredStrategies = strategies
    .filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let valA: any = a[sortBy];
      let valB: any = b[sortBy];

      if (sortBy === 'profit') {
        valA = parseFloat(a.profit.replace('$', '').replace('k', '').replace('+', ''));
        valB = parseFloat(b.profit.replace('$', '').replace('k', '').replace('+', ''));
      } else if (sortBy === 'winRate') {
        valA = parseFloat(a.winRate);
        valB = parseFloat(b.winRate);
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

  const selectedData = strategies.filter(s => selectedStrats.includes(s.name));

  const handleCreateStrategy = (newStrat: any) => {
    setStrategies([newStrat, ...strategies]);
  };

  const handleUpdateStrategy = (name: string, newParams: any) => {
    setStrategies(prev => prev.map(s => s.name === name ? { ...s, parameters: newParams } : s));
  };

  const handleBulkStatusUpdate = (newStatus: 'Active' | 'Standby') => {
    setStrategies(prev => prev.map(s => 
      selectedStrats.includes(s.name) ? { ...s, status: newStatus } : s
    ));
  };

  const handleBulkDelete = () => {
    setStrategies(prev => prev.filter(s => !selectedStrats.includes(s.name)));
    setSelectedStrats([]);
  };

  const handleBulkBacktest = () => {
    setScreen('backtest-lab');
  };

  const handleBulkExport = () => {
    const selected = strategies.filter(s => selectedStrats.includes(s.name));
    if (selected.length === 0) return;

    const headers = ['Name', 'Version', 'Status', 'Win Rate', 'Profit', 'Risk', 'Sharpe', 'Drawdown'];
    const csvRows = [
      headers.join(','),
      ...selected.map(s => [
        s.name,
        s.version,
        s.status,
        s.winRate,
        s.profit.replace('$', '').replace(',', ''),
        s.risk,
        s.sharpe,
        s.drawdown
      ].join(','))
    ];

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `aurum_strategies_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleSelectAll = () => {
    if (selectedStrats.length === strategies.length) {
      setSelectedStrats([]);
    } else {
      setSelectedStrats(strategies.map(s => s.name));
    }
  };

  return (
    <div className="space-y-8">
      <CreateStrategyModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onCreate={handleCreateStrategy}
      />
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface uppercase">Strategy Control Center</h1>
          <p className="text-on-surface-variant text-sm font-medium uppercase tracking-widest">Logic Orchestration & Parameter Tuning</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsAIModalOpen(true)}
            className="bg-surface-container-high text-primary px-6 py-2.5 rounded-sm font-bold flex items-center gap-2 hover:bg-surface-bright transition-all border border-primary/20"
          >
            <Cpu size={16} />
            AI GENERATOR
          </button>
          <button 
            onClick={() => setScreen('backtest-lab')}
            className="bg-surface-container-high text-on-surface px-6 py-2.5 rounded-sm font-bold flex items-center gap-2 hover:bg-surface-bright transition-all border border-outline-variant/20"
          >
            <FlaskConical size={16} className="text-primary" />
            BACKTEST LAB
          </button>
          {selectedStrats.length >= 2 && (
            <button 
              onClick={() => setShowComparison(!showComparison)}
              className="bg-surface-container-high text-primary px-6 py-2.5 rounded-sm font-bold flex items-center gap-2 hover:bg-surface-bright transition-all border border-primary/20"
            >
              <ArrowLeftRight size={16} />
              {showComparison ? 'CLOSE COMPARISON' : `COMPARE (${selectedStrats.length})`}
            </button>
          )}
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-primary text-on-primary px-6 py-2.5 rounded-sm font-bold flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary/10"
          >
            <Plus size={16} />
            INITIALIZE STRATEGY
          </button>
        </div>
      </header>

      <AIStrategyGeneratorModal 
        isOpen={isAIModalOpen} 
        onClose={() => setIsAIModalOpen(false)} 
        onGenerate={handleCreateStrategy} 
      />

      <div className="flex flex-wrap items-center gap-4 bg-surface-container-low p-4 rounded-xl border border-outline-variant/10">
        <div className="flex-1 min-w-[240px] relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input 
            type="text" 
            placeholder="Search strategies..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-sm pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Status:</span>
          <div className="flex gap-1">
            {(['All', 'Active', 'Standby', 'Error'] as const).map(status => (
              <button 
                key={status}
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "px-3 py-1 rounded-sm text-[10px] font-bold uppercase transition-all border",
                  statusFilter === status 
                    ? "bg-primary text-on-primary border-primary" 
                    : "bg-surface-container-high text-on-surface-variant border-outline-variant/10 hover:text-on-surface"
                )}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
        <div className="h-6 w-px bg-outline-variant/20 mx-2" />
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Sort:</span>
          <select 
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="bg-surface-container-lowest border border-outline-variant/20 rounded-sm px-3 py-1 text-[10px] font-bold uppercase text-on-surface focus:outline-none focus:border-primary"
          >
            <option value="name">Name</option>
            <option value="profit">PnL</option>
            <option value="winRate">Win Rate</option>
            <option value="risk">Risk</option>
          </select>
          <button 
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="p-1 text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {sortOrder === 'asc' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          </button>
        </div>
      </div>

      {selectedStrats.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-6">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant flex items-center gap-2">
                <Activity size={12} className="text-primary" />
                Live Selection Metrics ({selectedStrats.length})
              </h3>
              <div className="h-4 w-px bg-outline-variant/20" />
              <div className="flex gap-3">
                <button 
                  onClick={() => handleBulkStatusUpdate('Active')}
                  className="text-[10px] font-bold text-tertiary hover:text-tertiary/80 transition-colors uppercase tracking-widest flex items-center gap-1.5"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                  Activate Selected
                </button>
                <button 
                  onClick={() => handleBulkStatusUpdate('Standby')}
                  className="text-[10px] font-bold text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-widest flex items-center gap-1.5"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-on-surface-variant" />
                  Deactivate Selected
                </button>
                <button 
                  onClick={handleBulkBacktest}
                  className="text-[10px] font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-widest flex items-center gap-1.5"
                >
                  <FlaskConical size={12} />
                  Backtest Selected
                </button>
                <button 
                  onClick={handleBulkExport}
                  className="text-[10px] font-bold text-tertiary hover:text-tertiary/80 transition-colors uppercase tracking-widest flex items-center gap-1.5"
                >
                  <Download size={12} />
                  Export Selected
                </button>
                <button 
                  onClick={handleBulkDelete}
                  className="text-[10px] font-bold text-error hover:text-error/80 transition-colors uppercase tracking-widest flex items-center gap-1.5"
                >
                  <X size={12} />
                  Delete Selected
                </button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleSelectAll}
                className="text-[10px] font-bold text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-widest"
              >
                {selectedStrats.length === strategies.length ? 'Deselect All' : 'Select All'}
              </button>
              <button 
                onClick={() => setSelectedStrats([])}
                className="text-[10px] font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-widest"
              >
                Clear Selection
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5 h-32">
              <p className="text-[9px] font-bold text-on-surface-variant uppercase mb-2">Win Rate Distribution (%)</p>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={selectedData.map(s => ({ name: s.name, value: parseFloat(s.winRate) }))}>
                  <XAxis dataKey="name" hide />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#151619', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                    itemStyle={{ color: '#00FF00', fontSize: '10px' }}
                    labelStyle={{ display: 'none' }}
                  />
                  <Bar dataKey="value" fill="#00FF00" radius={[2, 2, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="col-span-12 md:col-span-5 h-32">
              <p className="text-[9px] font-bold text-on-surface-variant uppercase mb-2">PnL Performance ($k)</p>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={selectedData.map(s => ({ 
                  name: s.name, 
                  value: parseFloat(s.profit.replace('$', '').replace('k', '').replace('+', '')) 
                }))}>
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#151619', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                    itemStyle={{ color: '#00FF00', fontSize: '10px' }}
                    labelStyle={{ display: 'none' }}
                  />
                  <Bar dataKey="value" radius={[2, 2, 0, 0]} barSize={30}>
                    {selectedData.map((entry, index) => {
                      const val = parseFloat(entry.profit.replace('$', '').replace('k', '').replace('+', ''));
                      return <Cell key={`cell-${index}`} fill={val >= 0 ? '#00FF00' : '#FF4444'} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="col-span-12 md:col-span-2">
              <p className="text-[9px] font-bold text-on-surface-variant uppercase mb-2">Risk Profile</p>
              <div className="space-y-1.5 max-h-32 overflow-y-auto custom-scrollbar pr-1">
                {selectedData.map(s => (
                  <div key={s.name} className="flex justify-between items-center bg-surface-container-lowest/40 p-2 rounded border border-outline-variant/10 group hover:border-primary/20 transition-colors">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <div className={cn("w-1 h-1 rounded-full shrink-0", 
                        s.risk === 'Low' ? "bg-tertiary" : 
                        s.risk === 'High' ? "bg-error" : 
                        "bg-primary"
                      )} />
                      <span className="text-[8px] font-bold text-on-surface-variant truncate">{s.name}</span>
                    </div>
                    <span className={cn("text-[9px] font-black uppercase shrink-0 ml-2", 
                      s.risk === 'Low' ? "text-tertiary" : 
                      s.risk === 'High' ? "text-error" : 
                      "text-primary"
                    )}>{s.risk}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {showComparison && selectedData.length >= 2 && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-surface-container p-8 rounded-xl border border-primary/30 shadow-2xl relative">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Side-by-Side Performance Audit</h2>
                <button onClick={() => setShowComparison(false)} className="text-on-surface-variant hover:text-on-surface">
                  <X size={20} />
                </button>
              </div>
              
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-12 xl:col-span-7 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-outline-variant/20">
                        <th className="py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Metric</th>
                        {selectedData.map(s => (
                          <th key={s.name} className="py-4 px-6 text-sm font-bold text-on-surface whitespace-nowrap">{s.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/10">
                      <tr>
                        <td className="py-4 text-[10px] font-bold uppercase text-on-surface-variant">Win Rate</td>
                        {selectedData.map(s => (
                          <td key={s.name} className="py-4 px-6 text-sm font-bold text-tertiary tabular">{s.winRate}</td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-4 text-[10px] font-bold uppercase text-on-surface-variant">Total PnL</td>
                        {selectedData.map(s => (
                          <td key={s.name} className={cn("py-4 px-6 text-sm font-bold tabular", s.profit.startsWith('+') ? "text-tertiary" : "text-error")}>{s.profit}</td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-4 text-[10px] font-bold uppercase text-on-surface-variant">Risk Level</td>
                        {selectedData.map(s => (
                          <td key={s.name} className="py-4 px-6">
                            <span className={cn("text-[10px] font-bold uppercase px-2 py-0.5 rounded", 
                              s.risk === 'Low' ? "bg-tertiary/10 text-tertiary" : 
                              s.risk === 'High' ? "bg-error/10 text-error" : 
                              "bg-primary/10 text-primary"
                            )}>{s.risk}</span>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-4 text-[10px] font-bold uppercase text-on-surface-variant">Sharpe Ratio</td>
                        {selectedData.map(s => (
                          <td key={s.name} className="py-4 px-6 text-sm font-bold text-on-surface tabular">{s.sharpe}</td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-4 text-[10px] font-bold uppercase text-on-surface-variant">Max Drawdown</td>
                        {selectedData.map(s => (
                          <td key={s.name} className="py-4 px-6 text-sm font-bold text-error tabular">{s.drawdown}</td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="col-span-12 xl:col-span-5 space-y-8">
                  <div className="h-48 bg-surface-container-lowest/50 p-4 rounded-lg border border-outline-variant/10">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-4 flex items-center gap-2">
                      <BarChart3 size={12} className="text-primary" />
                      Win Rate Comparison (%)
                    </h4>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={selectedData.map(s => ({ name: s.name, value: parseFloat(s.winRate) }))}>
                        <XAxis dataKey="name" hide />
                        <YAxis hide domain={[0, 100]} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#151619', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                          itemStyle={{ color: '#00FF00', fontSize: '12px', fontWeight: 'bold' }}
                        />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                          {selectedData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#00FF00' : '#F27D26'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="h-48 bg-surface-container-lowest/50 p-4 rounded-lg border border-outline-variant/10">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-4 flex items-center gap-2">
                      <TrendingUp size={12} className="text-tertiary" />
                      PnL Comparison (k$)
                    </h4>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={selectedData.map(s => ({ 
                        name: s.name, 
                        value: parseFloat(s.profit.replace('$', '').replace('k', '').replace('+', '')) 
                      }))}>
                        <XAxis dataKey="name" hide />
                        <YAxis hide />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#151619', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                          itemStyle={{ color: '#00FF00', fontSize: '12px', fontWeight: 'bold' }}
                        />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                          {selectedData.map((entry, index) => {
                            const val = parseFloat(entry.profit.replace('$', '').replace('k', '').replace('+', ''));
                            return <Cell key={`cell-${index}`} fill={val >= 0 ? '#00FF00' : '#FF4444'} />;
                          })}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-12 gap-6">
        {filteredStrategies.map((strat) => (
          <StrategyCard 
            key={strat.name} 
            strat={strat} 
            isSelected={selectedStrats.includes(strat.name)} 
            onToggle={toggleSelection} 
            onUpdate={handleUpdateStrategy}
          />
        ))}
      </div>
    </div>
  );
};

const ComplianceScreen = () => (
  <div className="max-w-6xl mx-auto space-y-8">
    <div className="text-center space-y-4">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
        <Shield size={32} />
      </div>
      <h1 className="font-headline text-4xl font-extrabold tracking-tighter text-on-surface uppercase">Institutional Compliance</h1>
      <p className="text-on-surface-variant font-medium">Please review and authorize the following regulatory disclosures for AURUM FX Vault access.</p>
    </div>

    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-12 lg:col-span-8 bg-surface-container rounded-xl border border-outline-variant/10 overflow-hidden">
        <div className="p-8 space-y-6">
          <section className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary">01. Risk Disclosure</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">Trading foreign exchange on margin carries a high level of risk and may not be suitable for all investors. The high degree of leverage can work against you as well as for you. Before deciding to trade foreign exchange, you should carefully consider your investment objectives, level of experience, and risk appetite.</p>
          </section>
          <section className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary">02. Algorithmic Execution</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">By enabling autonomous trading bots, you acknowledge that execution is handled by the AURUM Intelligence Engine. While the system employs advanced risk management, market conditions can lead to slippage or unexpected execution outcomes.</p>
          </section>
          <section className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary">03. Data Privacy & Security</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">Your data is stored in the Obsidian Vault with AES-256 encryption. Access is logged and audited for institutional compliance. We do not share your trading strategies or performance data with third parties.</p>
          </section>
        </div>
        <div className="bg-surface-container-lowest p-8 border-t border-outline-variant/10 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <input type="checkbox" className="w-5 h-5 rounded border-outline-variant/30 bg-surface text-primary focus:ring-primary/20" id="agree" />
            <label htmlFor="agree" className="text-sm font-bold text-on-surface cursor-pointer">I acknowledge and accept all institutional risk disclosures.</label>
          </div>
          <button className="w-full max-w-sm bg-primary text-on-primary py-4 rounded-sm font-bold uppercase tracking-widest hover:brightness-110 transition-all shadow-xl shadow-primary/10">Authorize Vault Access</button>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-6">
            <Cpu size={18} className="text-primary" />
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant">AI Compliance Monitor</h3>
          </div>
          <div className="space-y-4">
            {[
              { label: 'KYC Verification', status: 'Verified', color: 'text-tertiary' },
              { label: 'AML Screening', status: 'Clear', color: 'text-tertiary' },
              { label: 'Risk Profile', status: 'Institutional', color: 'text-primary' },
              { label: 'Audit Trail', status: 'Active', color: 'text-tertiary' }
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center p-3 bg-surface-container-lowest rounded border border-outline-variant/5">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{item.label}</span>
                <span className={cn("text-[10px] font-black uppercase tracking-widest", item.color)}>{item.status}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-primary/5 rounded border border-primary/10">
            <p className="text-[10px] text-primary font-bold uppercase tracking-widest leading-relaxed">
              AURUM AI is continuously monitoring execution vectors to ensure compliance with MiFID II and CFTC regulations.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const SettingsScreen = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <div className="space-y-8">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface uppercase">Platform Configurations</h1>
        <p className="text-on-surface-variant text-sm font-medium uppercase tracking-widest">Global System Parameters</p>
      </div>
      <button 
        onClick={() => setScreen('docs')}
        className="flex items-center gap-2 px-4 py-2 bg-surface-container-high hover:bg-surface-bright text-primary rounded border border-primary/20 text-xs font-bold uppercase tracking-widest transition-all"
      >
        <BookOpen size={14} />
        View Documentation
      </button>
    </header>

    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-12 lg:col-span-3 space-y-1">
        {['General', 'Security', 'API Keys', 'Notifications', 'Appearance', 'Advanced'].map((tab, i) => (
          <button key={tab} className={cn(
            "w-full text-left px-4 py-3 rounded text-sm font-bold transition-all",
            i === 0 ? "bg-surface-container-high text-primary" : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
          )}>{tab}</button>
        ))}
      </div>
      <div className="col-span-12 lg:col-span-9 bg-surface-container p-8 rounded-xl border border-outline-variant/10 space-y-8">
        <section className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant border-b border-outline-variant/10 pb-4">General Settings</h3>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface uppercase tracking-widest">Base Currency</label>
              <select className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-2.5 text-sm text-on-surface focus:ring-primary/20 focus:border-primary">
                <option>USD - US Dollar</option>
                <option>EUR - Euro</option>
                <option>GBP - British Pound</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface uppercase tracking-widest">Timezone</label>
              <select className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-2.5 text-sm text-on-surface focus:ring-primary/20 focus:border-primary">
                <option>UTC (London)</option>
                <option>EST (New York)</option>
                <option>HKT (Hong Kong)</option>
              </select>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant border-b border-outline-variant/10 pb-4">Security Protocol</h3>
          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded border border-outline-variant/5">
            <div>
              <div className="text-sm font-bold text-on-surface">Two-Factor Authentication</div>
              <div className="text-[10px] text-on-surface-variant uppercase font-bold">Enhanced Vault Protection</div>
            </div>
            <div className="w-12 h-6 bg-tertiary rounded-full flex items-center px-1">
              <div className="w-4 h-4 bg-white rounded-full translate-x-6"></div>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded border border-outline-variant/5">
            <div>
              <div className="text-sm font-bold text-on-surface">Auto-Lock Session</div>
              <div className="text-[10px] text-on-surface-variant uppercase font-bold">Lock after 15m inactivity</div>
            </div>
            <div className="w-12 h-6 bg-tertiary rounded-full flex items-center px-1">
              <div className="w-4 h-4 bg-white rounded-full translate-x-6"></div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant border-b border-outline-variant/10 pb-4">Help & Support</h3>
          <div className="bg-primary/5 p-6 rounded-xl border border-primary/10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded bg-primary/10 flex items-center justify-center text-primary">
                <BookOpen size={24} />
              </div>
              <div>
                <div className="text-sm font-bold text-on-surface">Need help with the platform?</div>
                <div className="text-xs text-on-surface-variant">Access our comprehensive documentation for system specifications, operational protocols, and security guidelines.</div>
              </div>
            </div>
            <button 
              onClick={() => setScreen('docs')}
              className="px-6 py-2.5 bg-primary text-on-primary rounded-sm font-bold uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-primary/10"
            >
              Open Documentation Vault
            </button>
          </div>
        </section>

        <div className="pt-4 flex justify-end gap-4">
          <button className="px-6 py-2.5 text-xs font-bold text-on-surface-variant uppercase tracking-widest hover:text-on-surface transition-colors">Reset Defaults</button>
          <button className="bg-primary text-on-primary px-8 py-2.5 rounded-sm font-bold uppercase tracking-widest hover:brightness-110 transition-all">Save Changes</button>
        </div>
      </div>
    </div>
  </div>
);

const DocsScreen = () => (
  <div className="max-w-5xl mx-auto space-y-8">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface uppercase">Institutional Documentation Vault</h1>
        <p className="text-on-surface-variant text-sm font-medium uppercase tracking-widest">System Specifications & Operational Protocols</p>
      </div>
      <div className="flex gap-2">
        <div className="bg-surface-container-low px-4 py-2 rounded border border-outline-variant/10 flex items-center gap-2">
          <Search size={14} className="text-on-surface-variant" />
          <input placeholder="Search docs..." className="bg-transparent border-none focus:ring-0 text-xs text-on-surface w-32" />
        </div>
      </div>
    </header>

    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-4">Core Modules</h3>
          <div className="space-y-1">
            {['Introduction', 'System Architecture', 'Risk Management', 'Execution Engine', 'API Integration', 'Security Protocols'].map((item, i) => (
              <button key={item} className={cn(
                "w-full text-left px-4 py-2.5 rounded text-xs font-bold transition-all flex items-center justify-between group",
                i === 0 ? "bg-primary/10 text-primary" : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              )}>
                {item}
                <ChevronRight size={14} className={cn("transition-transform", i === 0 ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100")} />
              </button>
            ))}
          </div>
        </div>
        <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-4">Quick Resources</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-3 bg-surface-container-lowest rounded border border-outline-variant/5 text-left hover:bg-surface-container-high transition-all">
              <FileCheck size={18} className="text-primary" />
              <div>
                <div className="text-xs font-bold text-on-surface">API Reference</div>
                <div className="text-[9px] text-on-surface-variant uppercase">v4.2.0 PDF</div>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 p-3 bg-surface-container-lowest rounded border border-outline-variant/5 text-left hover:bg-surface-container-high transition-all">
              <Shield size={18} className="text-tertiary" />
              <div>
                <div className="text-xs font-bold text-on-surface">Compliance Pack</div>
                <div className="text-[9px] text-on-surface-variant uppercase">Updated 2024</div>
              </div>
            </button>
          </div>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-8 bg-surface-container p-10 rounded-xl border border-outline-variant/10">
        <article className="prose prose-invert max-w-none space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-headline font-extrabold text-on-surface uppercase tracking-tight">Introduction to AURUM FX</h2>
            <p className="text-on-surface-variant leading-relaxed">The AURUM FX Institutional Vault is a high-frequency, low-latency trading environment designed for professional asset managers and institutional desks. The platform combines surgical execution precision with obsidian-grade security protocols.</p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 py-8 border-y border-outline-variant/10">
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-3">System Integrity</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">All execution logic is handled by the AURUM Intelligence Engine, operating on dedicated bare-metal nodes in London (LD4) and New York (NY4).</p>
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-3">Risk Orchestration</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">The Risk Hub enforces hard-coded capital protection policies, including real-time drawdown monitoring and automated position liquidation.</p>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-on-surface">Operational Prerequisites</h3>
            <ul className="space-y-3">
              {[
                'Verified Institutional Clearance Level 4',
                'Active FIX/REST API Gateway Connection',
                'Compliance Authorization (Annual Review)',
                'Minimum Equity Threshold: $1,000,000'
              ].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-on-surface-variant">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </div>
  </div>
);

const BacktestLabScreen = () => {
  const [isBacktesting, setIsBacktesting] = useState(false);
  const [progress, setProgress] = useState(0);

  const runBacktest = () => {
    setIsBacktesting(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsBacktesting(false);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface uppercase">Backtest Lab</h1>
          <p className="text-on-surface-variant text-sm font-medium uppercase tracking-widest">Historical Simulation & Alpha Validation</p>
        </div>
        <button 
          onClick={runBacktest}
          disabled={isBacktesting}
          className={cn(
            "bg-primary text-on-primary px-8 py-3 rounded-sm font-bold flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary/10",
            isBacktesting && "opacity-50 cursor-not-allowed"
          )}
        >
          {isBacktesting ? <Activity size={18} className="animate-spin" /> : <Play size={18} fill="currentColor" />}
          {isBacktesting ? "SIMULATING..." : "RUN BACKTEST"}
        </button>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6">Parameters</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Strategy</label>
                <select className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-2.5 text-xs text-on-surface focus:ring-primary/20 focus:border-primary">
                  <option>Gold Mean Reversion v4.2</option>
                  <option>Obsidian Scalper v2.0</option>
                  <option>London Breakout v1.5</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Symbol</label>
                <select className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-2.5 text-xs text-on-surface focus:ring-primary/20 focus:border-primary">
                  <option>XAU/USD (Spot Gold)</option>
                  <option>EUR/USD</option>
                  <option>GBP/USD</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Start Date</label>
                  <input type="date" defaultValue="2023-01-01" className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-2.5 text-xs text-on-surface focus:ring-primary/20 focus:border-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">End Date</label>
                  <input type="date" defaultValue="2023-12-31" className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-2.5 text-xs text-on-surface focus:ring-primary/20 focus:border-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Initial Capital</label>
                <input type="text" defaultValue="$1,000,000" className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded p-2.5 text-xs text-on-surface focus:ring-primary/20 focus:border-primary" />
              </div>
            </div>
          </div>

          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/10">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6">Simulation Status</h3>
            {isBacktesting ? (
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-primary">Processing Data...</span>
                  <span className="text-on-surface tabular">{progress}%</span>
                </div>
                <div className="h-1.5 bg-surface-container-lowest rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-100" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="text-[10px] text-on-surface-variant uppercase leading-relaxed">Simulating 245,021 ticks across 12 months...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-on-surface-variant/40">
                <FlaskConical size={48} className="mb-4" />
                <p className="text-[10px] font-bold uppercase tracking-widest">Ready for simulation</p>
              </div>
            )}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-surface-container p-8 rounded-xl border border-outline-variant/10 min-h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant">Equity Curve Projection</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase">Strategy</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-surface-bright"></div>
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase">Benchmark</span>
                </div>
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center relative">
              {progress === 100 || !isBacktesting ? (
                <div className="w-full h-full opacity-60">
                  <svg className="w-full h-full" viewBox="0 0 1000 300" preserveAspectRatio="none">
                    <path d="M0,280 Q100,260 200,270 T400,220 T600,180 T800,190 T1000,140" fill="none" stroke="#f2ca50" strokeWidth="3" />
                    <path d="M0,280 Q100,275 200,280 T400,270 T600,275 T800,270 T1000,265" fill="none" stroke="#3a3939" strokeWidth="2" strokeDasharray="4" />
                  </svg>
                </div>
              ) : (
                <div className="text-on-surface-variant/20 font-headline text-4xl font-black uppercase tracking-tighter">Simulation in Progress</div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {[
              { label: 'Total Return', value: '+14.2%', color: 'text-tertiary' },
              { label: 'Max Drawdown', value: '3.8%', color: 'text-error' },
              { label: 'Sharpe Ratio', value: '2.14', color: 'text-primary' }
            ].map((stat) => (
              <div key={stat.label} className="bg-surface-container p-5 rounded-xl border border-outline-variant/10">
                <div className="text-[10px] text-on-surface-variant uppercase font-black tracking-widest mb-1">{stat.label}</div>
                <div className={cn("text-2xl font-headline font-black tabular", stat.color)}>{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminTeamScreen = () => (
  <div className="space-y-8">
    <header className="flex justify-between items-center">
      <div>
        <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface uppercase">Admin Team</h1>
        <p className="text-on-surface-variant text-sm font-medium uppercase tracking-widest">Clearance & Access Management</p>
      </div>
      <button className="bg-primary text-on-primary px-6 py-2.5 rounded-sm font-bold flex items-center gap-2 hover:brightness-110 transition-all">
        <Users size={16} />
        ADD TEAM MEMBER
      </button>
    </header>

    <div className="bg-surface-container rounded-xl border border-outline-variant/10 overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-surface-container-lowest border-b border-outline-variant/15">
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Member</th>
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Role</th>
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Clearance</th>
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Status</th>
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Last Active</th>
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/5">
          {[
            { name: 'Admin_Main', email: 'benny.malonee@gmail.com', role: 'System Architect', level: 'Level 4', status: 'Online', last: 'Now', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALR11Z9qtubvjW0Y4KYL63SPnep9PnR_jjyh2w1MzdAX900kS0tHN9_noVKjnCMTbeogaGgmWQSECtwNvrCn_Hd9_D---QblWdlCwhCLgKjYeaTMHihm63ynSbles3A1MI8nes0hbTvu_wIitCdiJpFjm7qwikLnp55RBGWJgUSsMlCCl-dWgQVG-IbeyU2j6vXXsjXGzK4B3qjCLtf5PRwFet3DuwQKXENKRpcZ5McQ7CTIgZ6kV-iAgSkmq2ZiR-V1ELej8NqA' },
            { name: 'Risk_Auditor_01', email: 'risk@aurum.fx', role: 'Compliance Officer', level: 'Level 3', status: 'Offline', last: '2h ago', avatar: 'https://picsum.photos/seed/risk/100/100' },
            { name: 'Bot_Operator_Alpha', email: 'ops@aurum.fx', role: 'Execution Specialist', level: 'Level 2', status: 'Online', last: 'Now', avatar: 'https://picsum.photos/seed/ops/100/100' },
            { name: 'Strategy_Dev_04', email: 'dev@aurum.fx', role: 'Quant Developer', level: 'Level 2', status: 'Offline', last: '1d ago', avatar: 'https://picsum.photos/seed/dev/100/100' }
          ].map((member, i) => (
            <tr key={i} className="hover:bg-surface-container-high transition-colors group">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img src={member.avatar} alt={member.name} className="w-8 h-8 rounded-full border border-outline-variant/20" referrerPolicy="no-referrer" />
                  <div>
                    <div className="text-sm font-bold text-on-surface">{member.name}</div>
                    <div className="text-[10px] text-on-surface-variant">{member.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-xs font-medium text-on-surface-variant">{member.role}</td>
              <td className="px-6 py-4">
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">{member.level}</span>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <div className={cn("w-1.5 h-1.5 rounded-full", member.status === 'Online' ? "bg-tertiary" : "bg-on-surface-variant")}></div>
                  <span className="text-xs font-bold text-on-surface">{member.status}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-xs text-on-surface-variant tabular">{member.last}</td>
              <td className="px-6 py-4 text-right">
                <button className="p-2 hover:bg-surface-container-lowest rounded transition-colors text-on-surface-variant hover:text-on-surface">
                  <MoreHorizontal size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const renderScreenLogic = (activeScreen: Screen, setScreen: (s: Screen) => void, isBotRunning: boolean, setIsBotRunning: (b: boolean) => void) => {
  switch (activeScreen) {
    case 'dashboard': return <DashboardScreen isBotRunning={isBotRunning} setIsBotRunning={setIsBotRunning} />;
    case 'markets': return <MarketsScreen />;
    case 'analytics': return <AnalyticsScreen />;
    case 'risk-hub': return <RiskHubScreen />;
    case 'bot-operator': return <BotOperatorScreen isBotRunning={isBotRunning} setIsBotRunning={setIsBotRunning} />;
    case 'audit-log': return <AuditLogScreen />;
    case 'broker': return <BrokerScreen />;
    case 'strategies': return <StrategiesScreen setScreen={setScreen} />;
    case 'compliance': return <ComplianceScreen />;
    case 'settings': return <SettingsScreen setScreen={setScreen} />;
    case 'docs': return <DocsScreen />;
    case 'backtest-lab': return <BacktestLabScreen />;
    case 'admin-team': return <AdminTeamScreen />;
    default: return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-on-surface-variant">
        <Activity size={64} className="opacity-20 mb-4 animate-pulse" />
        <h2 className="text-2xl font-headline font-bold uppercase tracking-widest">Module Under Maintenance</h2>
        <p className="mt-2 text-sm uppercase font-medium opacity-60">This section is currently being provisioned for institutional access.</p>
      </div>
    );
  }
};

const RiskHubScreenWrapper = () => <RiskHubScreen />;

// --- Main App Component ---

function App() {
  const [activeScreen, setScreen] = useState<Screen>('dashboard');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isBotRunning, setIsBotRunning] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderScreen = () => renderScreenLogic(activeScreen, setScreen, isBotRunning, setIsBotRunning);

  return (
    <div className="min-h-screen bg-surface flex">
      <Sidebar activeScreen={activeScreen} setScreen={setScreen} />
      
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <TopNav onSearchClick={() => setIsCommandPaletteOpen(true)} />
        
        <main className="flex-1 pt-24 pb-12 px-10 overflow-y-auto no-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScreen}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="px-10 py-4 border-t border-outline-variant/10 bg-surface flex justify-between items-center text-[10px] text-on-surface-variant/50 uppercase tracking-[0.2em] font-bold">
          <div>© 2024 AURUM FX Institutional. Encrypted Obsidian Vault.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Regulatory Disclosures</a>
          </div>
        </footer>
      </div>

      <CommandPalette isOpen={isCommandPaletteOpen} onClose={() => setIsCommandPaletteOpen(false)} />
    </div>
  );
}

export default App;
