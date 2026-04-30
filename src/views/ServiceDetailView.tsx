import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Server, Activity, Terminal as TerminalIcon, 
  Settings, RefreshCw, StopCircle, Trash2, 
  Play, Key, ExternalLink, GitBranch, ShieldCheck, Box, BarChart2
} from 'lucide-react';
import { Service, EnvVar } from '../types';
import { Terminal } from '../components/Terminal';
import { cn } from '../lib/utils';
import { EnvForm } from '../components/EnvForm';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  service: Service;
  onUpdateService: (service: Service) => void;
  onBack: () => void;
}

const mockChartData = [
  { time: '00:00', value: 100 },
  { time: '04:00', value: 120 },
  { time: '08:00', value: 110 },
  { time: '12:00', value: 140 },
  { time: '16:00', value: 135 },
  { time: '20:00', value: 160 },
  { time: '24:00', value: 180 },
];

export function ServiceDetailView({ service, onUpdateService, onBack }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'trading' | 'env' | 'logs' | 'settings'>('overview');
  const [isDeploying, setIsDeploying] = useState(false);

  const handleRedeploy = () => {
    setIsDeploying(true);
    // Simulate redeploy
    setTimeout(() => {
      setIsDeploying(false);
      onUpdateService({
        ...service,
        status: 'running',
        lastDeployedAt: new Date().toISOString(),
        logs: [...service.logs, `[${new Date().toISOString()}] System redeployed via Admin Action`]
      });
    }, 3000);
  };

  const handleStop = () => {
    onUpdateService({
      ...service,
      status: service.status === 'stopped' ? 'running' : 'stopped',
      logs: [...service.logs, `[${new Date().toISOString()}] Service status changed by Admin`]
    });
  };

  const handleEnvUpdate = (updatedVars: any) => {
    onUpdateService({
      ...service,
      envs: updatedVars
    });
    // Switch to logs and simulate restart
    setActiveTab('logs');
    handleRedeploy();
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-300">
      {/* Header */}
      <div className="p-6 border-b border-zinc-800/50 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                <Box className="w-6 h-6 text-zinc-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold tracking-tight text-white">{service.name}</h1>
                  <span className={cn(
                    "px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold border",
                    service.status === 'running' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                    service.status === 'stopped' ? "bg-zinc-800 text-zinc-400 border-zinc-700" :
                    "bg-orange-500/10 text-orange-400 border-orange-500/20"
                  )}>
                    {service.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1.5 text-xs text-zinc-500">
                  <span className="flex items-center gap-1"><Server className="w-3.5 h-3.5" /> {service.server}</span>
                  <span className="flex items-center gap-1"><GitBranch className="w-3.5 h-3.5" /> {service.branch}</span>
                  <span className="flex items-center gap-1 text-zinc-400">{service.repo}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={handleRedeploy}
                disabled={isDeploying}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {isDeploying ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                {isDeploying ? 'Deploying...' : 'Redeploy'}
              </button>
              <button className="p-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 rounded-lg transition-colors hidden sm:block">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-6 mt-8 -mb-6 overflow-x-auto no-scrollbar">
            {(['overview', 'trading', 'env', 'logs', 'settings'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={cn(
                  "pb-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
                  activeTab === tab 
                    ? "border-emerald-500 text-emerald-400" 
                    : "border-transparent text-zinc-400 hover:text-zinc-200"
                )}
              >
                <span className="capitalize">{tab === 'env' ? 'Environment' : tab}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-zinc-950">
        <div className="max-w-7xl mx-auto w-full h-full flex flex-col">
          <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="md:col-span-2 space-y-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                  <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-400" /> System Health
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800/50">
                        <span className="text-[10px] uppercase text-zinc-500 block mb-1">State</span>
                        <span className="text-sm font-medium capitalize">{service.health}</span>
                     </div>
                     <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800/50">
                        <span className="text-[10px] uppercase text-zinc-500 block mb-1">Uptime</span>
                        <span className="text-sm font-medium">{service.uptime}</span>
                     </div>
                     <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800/50">
                        <span className="text-[10px] uppercase text-zinc-500 block mb-1">Created At</span>
                        <span className="text-sm font-medium">{new Date(service.createdAt).toLocaleString()}</span>
                     </div>
                     <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800/50">
                        <span className="text-[10px] uppercase text-zinc-500 block mb-1">Last Deploy</span>
                        <span className="text-sm font-medium">{new Date(service.lastDeployedAt).toLocaleString()}</span>
                     </div>
                  </div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                   <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-400" /> Deployment Info
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-zinc-800/50">
                      <span className="text-sm text-zinc-400">Framework</span>
                      <span className="text-sm font-medium">{service.stack}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-zinc-800/50">
                      <span className="text-sm text-zinc-400">Server Host</span>
                      <span className="text-sm font-medium">{service.server}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-zinc-800/50">
                      <span className="text-sm text-zinc-400">Public IP</span>
                      <span className="text-sm font-mono text-emerald-400">{service.ip}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                 {/* Quick Actions */}
                 <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                   <h3 className="text-sm font-medium text-zinc-200 mb-4">Quick Actions</h3>
                   <div className="space-y-2">
                     <button onClick={handleStop} className="w-full flex items-center justify-between p-3 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 transition-colors group">
                       <span className="text-sm font-medium text-zinc-300 group-hover:text-zinc-50">
                         {service.status === 'stopped' ? 'Start Service' : 'Stop Service'}
                       </span>
                       <StopCircle className={cn("w-4 h-4", service.status === 'stopped' ? "text-emerald-400" : "text-red-400")} />
                     </button>
                     <button onClick={() => setActiveTab('env')} className="w-full flex items-center justify-between p-3 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 transition-colors group">
                       <span className="text-sm font-medium text-zinc-300 group-hover:text-zinc-50">Update API Keys</span>
                       <Key className="w-4 h-4 text-blue-400" />
                     </button>
                     <button className="w-full flex items-center justify-between p-3 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition-colors group">
                       <span className="text-sm font-medium text-red-500">Delete Integration</span>
                       <Trash2 className="w-4 h-4 text-red-500" />
                     </button>
                   </div>
                 </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'trading' && (
            <motion.div
              key="trading"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h2 className="text-lg font-medium text-zinc-100">Trading Overview</h2>
                  <p className="text-sm text-zinc-400 mt-1">Live metrics from your bot's execution engine.</p>
                </div>
                {service.metrics && (
                  <div className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium border border-blue-500/20 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" /> Live Sync Active
                  </div>
                )}
              </div>

              {service.metrics ? (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                      <span className="text-[10px] uppercase text-zinc-500 font-medium tracking-wider mb-2 block">Total Trades</span>
                      <div className="text-2xl font-bold text-zinc-100">{service.metrics.totalTrades}</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                      <span className="text-[10px] uppercase text-zinc-500 font-medium tracking-wider mb-2 block">Win Rate</span>
                      <div className="text-2xl font-bold text-emerald-400">{service.metrics.winRate}</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                      <span className="text-[10px] uppercase text-zinc-500 font-medium tracking-wider mb-2 block">Net PNL</span>
                      <div className="text-2xl font-bold text-emerald-400">{service.metrics.pnl}</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                      <span className="text-[10px] uppercase text-zinc-500 font-medium tracking-wider mb-2 block">24h Volume</span>
                      <div className="text-2xl font-bold text-blue-400">{service.metrics.dailyVolume}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                      <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
                        <BarChart2 className="w-4 h-4 text-emerald-500" /> Performance Matrix
                      </h3>
                      <div className="h-64 border border-zinc-800/50 rounded-lg bg-zinc-950/50 p-4">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={mockChartData}>
                            <defs>
                              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="time" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                              itemStyle={{ color: '#10b981' }}
                            />
                            <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorValue)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                      <h3 className="text-sm font-medium text-zinc-200 mb-4">Active Pairs</h3>
                      <div className="space-y-3">
                        {service.metrics.activePairs?.map(pair => (
                          <div key={pair} className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800/50 rounded-lg">
                            <span className="font-mono text-sm text-zinc-200">{pair}</span>
                            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-6 pt-6 border-t border-zinc-800/50">
                        <h3 className="text-[10px] uppercase tracking-wider text-zinc-500 mb-3 font-medium">Quick Config</h3>
                        <button onClick={() => setActiveTab('env')} className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium rounded-lg transition-colors">
                          Modify Strategy Envs
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-20 bg-zinc-900 border border-zinc-800 rounded-xl">
                   <Box className="w-10 h-10 text-zinc-600 mx-auto mb-4" />
                   <h3 className="text-zinc-300 font-medium mb-1">No Trading Metrics Available</h3>
                   <p className="text-zinc-500 text-sm max-w-sm mx-auto">This service does not seem to export trading metrics, or it hasn't execute any trades yet.</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'env' && (
            <motion.div
              key="env"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-3xl"
            >
               <div className="mb-6">
                 <h2 className="text-lg font-medium text-zinc-100">Environment Variables</h2>
                 <p className="text-sm text-zinc-400 mt-1">Manage process environment secrets. Updating these will trigger a service restart.</p>
               </div>
               {/* We re-use EnvForm but pass our current values */}
               <EnvForm 
                 vars={service.envs}
                 onSubmit={handleEnvUpdate}
               />
            </motion.div>
          )}

          {activeTab === 'logs' && (
            <motion.div
              key="logs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="h-full flex flex-col"
            >
               <Terminal 
                 logs={service.logs} 
                 status={service.status === 'running' ? 'success' : 'idle'} 
               />
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
