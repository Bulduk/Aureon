import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Search, ArrowRight, Box, ShieldCheck, Activity, Key, Loader2, Play, GitBranch } from 'lucide-react';
import { WizardTimeline, TimelineStep } from '../components/WizardTimeline';
import { Terminal } from '../components/Terminal';

interface Props {
  onDeployComplete: (newService: any) => void;
  onCancel: () => void;
}

export function DeployWizardView({ onDeployComplete, onCancel }: Props) {
  const [state, setState] = useState<'IDLE' | 'ANALYZING' | 'CONFIGURING' | 'DEPLOYING'>('IDLE');
  const [repoUrl, setRepoUrl] = useState('');
  const [branch, setBranch] = useState('main');
  const [repoDetails, setRepoDetails] = useState<{name: string, owner: string, description: string} | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [steps, setSteps] = useState<TimelineStep[]>([
    { id: '1', title: 'Repository Connection', description: 'Clone and verify repository access', status: 'pending' },
    { id: '2', title: 'Code Analysis', description: 'Detect framework, dependencies, and architecture', status: 'pending' },
    { id: '3', title: 'Environment Config', description: 'Resolve required environment variables', status: 'pending' },
    { id: '4', title: 'Build & Release', description: 'Install dependencies and compile project', status: 'pending' },
    { id: '5', title: 'Health Check', description: 'Verify application runtime status', status: 'pending' },
  ]);

  const updateStep = (id: string, status: TimelineStep['status']) => {
    setSteps(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const startDeployment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl) return;
    
    // Try to parse owner and name from URL
    let owner = 'unknown';
    let name = 'repository';
    try {
      const url = new URL(repoUrl);
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length >= 2) {
        owner = parts[0];
        name = parts[1].replace('.git', '');
      }
    } catch(e) {
      // Ignore URL parsing errors
    }
    
    setState('ANALYZING');
    setLogs(['Initiating deployment sequence...', `Targeting repository: ${repoUrl} (${branch || 'main'})`]);
    updateStep('1', 'running');

    // Simulate Agent Process
    setTimeout(() => {
      setLogs(l => [...l, 'git clone repository.git', 'Checkout complete.']);
      updateStep('1', 'success');
      updateStep('2', 'running');
      
      setTimeout(() => {
        setRepoDetails({
          name, owner, description: 'Automated Node.js application detected. Integrates standard framework patterns.'
        });
        setLogs(l => [...l, 'Analyzing repository structure...', 'Detected package.json', 'Found Node.js application structure']);
        
        setTimeout(() => {
          setLogs(l => [...l, 'Scanning for environment variables...', 'Found .env.example', 'Missing critical secrets: BINANCE_API_KEY, BINANCE_SECRET']);
          updateStep('2', 'success');
          updateStep('3', 'warning');
          setState('CONFIGURING');
        }, 1500);
      }, 2000);
    }, 1500);
  };

  const proceedToDeploy = () => {
    setState('DEPLOYING');
    updateStep('3', 'success');
    updateStep('4', 'running');
    setLogs(l => [...l, 'Pushing environment config targeting VPS: srv1630485.hstgr.cloud...', 'Starting build phase via Coolify API agent...']);

    setTimeout(() => {
      setLogs(l => [...l, 'Building Docker image...', 'Dependencies installed.', 'Starting container...']);
      updateStep('4', 'success');
      updateStep('5', 'running');
      
      setTimeout(() => {
        setLogs(l => [...l, 'Health check passed (Port: 3000)', 'Service is healthy.', 'Deployment complete.']);
        updateStep('5', 'success');
        
        setTimeout(() => {
          // Finish and return new service
          onDeployComplete({
            id: 'srv-' + Math.random().toString(36).substr(2, 9),
            name: 'VPS Node Bot',
            description: 'Automated Node.js Trading Bot',
            repo: repoUrl,
            branch: branch || 'main',
            stack: 'Node.js',
            server: 'srv1630485.hstgr.cloud',
            ip: '76.13.151.158',
            status: 'running',
            health: 'healthy',
            uptime: '0m',
            createdAt: new Date().toISOString(),
            lastDeployedAt: new Date().toISOString(),
            logs: logs,
            envs: [
              { key: 'BINANCE_TESTNET', value: 'true', required: true, secret: false, description: 'Connect to Binance testnet' },
              { key: 'PAPER_MODE', value: 'true', required: true, secret: false, description: 'Disable actual trading execution' },
              { key: 'NODE_ENV', value: 'production', required: true, secret: false },
              { key: 'BINANCE_API_KEY', value: '', required: false, secret: true },
              { key: 'BINANCE_SECRET', value: '', required: false, secret: true },
              { key: 'TRADING_PAIRS', value: 'BTCUSDT', required: true, secret: false, description: 'Comma separated list of pairs to trade' },
              { key: 'STRATEGY', value: 'SIMPLE_SMA', required: true, secret: false, description: 'Active trading strategy' },
              { key: 'MAX_POSITION_SIZE_USDT', value: '50', required: true, secret: false, description: 'Max position size per pair' },
              { key: 'STOP_LOSS_PCT', value: '2.0', required: true, secret: false, description: 'Global stop loss percentage' },
              { key: 'TAKE_PROFIT_PCT', value: '4.0', required: true, secret: false, description: 'Global take profit percentage' }
            ],
            metrics: {
              totalTrades: 0,
              winRate: '0.0%',
              pnl: '$0.00',
              activePairs: ['BTCUSDT'],
              dailyVolume: '$0.00'
            }
          });
        }, 1500);
      }, 2500);
    }, 3000);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto w-full animate-in fade-in duration-300">
      <div className="flex items-center gap-4 mb-8 text-sm font-medium text-zinc-400">
        <button onClick={onCancel} className="hover:text-zinc-200 transition-colors">Integrations</button>
        <span>/</span>
        <span className="text-zinc-50">New Integration</span>
      </div>

      <AnimatePresence mode="wait">
        {state === 'IDLE' && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mb-8 shadow-2xl">
              <Github className="w-8 h-8 text-zinc-300" />
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-center mb-4">
              Deploy effortlessly.
            </h1>
            <p className="text-zinc-400 text-lg text-center max-w-xl mb-12">
              Paste your GitHub repository link. Our engine will parse your stack, 
              configure the VPS environment, and deploy in seconds.
            </p>

            <form onSubmit={startDeployment} className="w-full max-w-2xl flex flex-col gap-3">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input
                  type="url"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/username/repository"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-12 pr-4 py-4 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-mono text-sm"
                  required
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <GitBranch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    placeholder="Branch (default: main)"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-12 pr-4 py-4 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-mono text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-4 sm:py-0 bg-zinc-100 text-zinc-950 font-medium rounded-xl hover:bg-white transition-colors flex items-center justify-center gap-2 shrink-0"
                >
                  Start
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl text-center">
               <div className="flex flex-col items-center p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50">
                  <Box className="w-6 h-6 text-zinc-400 mb-4" />
                  <h3 className="text-sm font-medium text-zinc-100 mb-2">Auto Detection</h3>
                  <p className="text-xs text-zinc-500">Automatically detects stack, Dockerfile, and .env structure.</p>
               </div>
               <div className="flex flex-col items-center p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50">
                  <ShieldCheck className="w-6 h-6 text-zinc-400 mb-4" />
                  <h3 className="text-sm font-medium text-zinc-100 mb-2">Secure Runtime</h3>
                  <p className="text-xs text-zinc-500">Deploy into isolated containers via Coolify with masked secrets.</p>
               </div>
               <div className="flex flex-col items-center p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50">
                  <Activity className="w-6 h-6 text-emerald-500 mb-4" />
                  <h3 className="text-sm font-medium text-zinc-100 mb-2">Live Monitoring</h3>
                  <p className="text-xs text-zinc-500">Integrated health checks and real-time terminal output stream.</p>
               </div>
            </div>
          </motion.div>
        )}

        {state !== 'IDLE' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Sidebar Timeline */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
                <h3 className="text-sm font-medium text-zinc-400 mb-6 uppercase tracking-wider">Deployment Pipeline</h3>
                <WizardTimeline steps={steps} />
              </div>

              <AnimatePresence>
                {(state === 'CONFIGURING' || state === 'DEPLOYING') && repoDetails && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden"
                  >
                    <div className="px-5 py-4 bg-zinc-900/80 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 mt-0.5">
                        <Github className="w-5 h-5 text-zinc-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-zinc-100 flex items-baseline gap-1 truncate">
                          <span className="text-zinc-400">{repoDetails.owner}</span>
                          <span className="text-zinc-600">/</span>
                          <span>{repoDetails.name}</span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">{repoDetails.description}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {(state === 'CONFIGURING' || state === 'DEPLOYING') && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden"
                  >
                    <div className="px-5 py-4 border-b border-zinc-800 bg-zinc-900/80 flex items-center justify-between">
                      <span className="text-sm font-medium">VPS Target Detected</span>
                      <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-zinc-800 text-zinc-400">Ubuntu 24.04</span>
                    </div>
                    <div className="p-5 space-y-4">
                      <div className="flex justify-between items-center border-b border-zinc-800/50 pb-2">
                        <span className="text-xs text-zinc-500">Platform</span>
                        <span className="text-sm font-medium text-blue-400">Coolify</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-zinc-800/50 pb-2">
                        <span className="text-xs text-zinc-500">Stack</span>
                        <span className="text-sm font-medium">Node.js API</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-zinc-500">IP</span>
                        <span className="text-xs font-mono font-medium py-1 px-2 bg-zinc-950 rounded">76.13.151.158</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              
              <AnimatePresence mode="popLayout">
                {state === 'CONFIGURING' && (
                  <motion.div
                    key="config"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
                  >
                     <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full bg-orange-500/10 text-orange-400 flex items-center justify-center shrink-0">
                           <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                           <h3 className="text-lg font-medium text-zinc-50">Safe Mode Setup Required</h3>
                           <p className="text-sm text-zinc-400 mt-0.5">
                             Sensitive API keys found in requirements. Proceeding in Paper Mode.
                           </p>
                        </div>
                     </div>

                     <div className="space-y-2 mb-6">
                        <div className="flex items-center justify-between text-sm p-3 bg-zinc-950 rounded-lg border border-zinc-800/50">
                          <span className="text-zinc-400 font-mono text-xs">PAPER_MODE</span>
                          <span className="text-emerald-400 font-medium text-xs">true</span>
                        </div>
                        <div className="flex items-center justify-between text-sm p-3 bg-zinc-950 rounded-lg border border-zinc-800/50">
                          <span className="text-zinc-400 font-mono text-xs">BINANCE_TESTNET</span>
                          <span className="text-emerald-400 font-medium text-xs">true</span>
                        </div>
                     </div>

                     <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                        <div className="text-xs text-zinc-500 flex items-center gap-2">
                           <Key className="w-4 h-4"/> You can add live keys later in the Admin Panel
                        </div>
                        <button
                          onClick={proceedToDeploy}
                          className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-medium rounded-lg transition-colors flex items-center gap-2 text-sm"
                        >
                          <Play className="w-4 h-4 fill-current"/> Deploy Testnet Server
                        </button>
                     </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div layout className="w-full">
                 <Terminal 
                   logs={logs} 
                   status={state === 'DEPLOYING' ? 'running' : 'idle'} 
                 />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
