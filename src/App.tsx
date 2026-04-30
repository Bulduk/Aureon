import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, Plus, Settings, Zap, 
  Menu, X, Server, LogOut 
} from 'lucide-react';
import { cn } from './lib/utils';
import { Service } from './types';
import { DashboardView } from './views/DashboardView';
import { ServiceDetailView } from './views/ServiceDetailView';
import { DeployWizardView } from './views/DeployWizardView';

type ViewState = 'DASHBOARD' | 'WIZARD' | 'SERVICE_DETAIL';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [services, setServices] = useState<Service[]>([{
    id: 'srv-demo-1',
    name: 'Binance Node Bot',
    description: 'Trading bot integration for Binance API',
    repo: 'https://github.com/user/binance-bot',
    branch: 'main',
    stack: 'Node.js',
    server: 'srv1630485.hstgr.cloud',
    ip: '76.13.151.158',
    status: 'running',
    health: 'healthy',
    uptime: '1m',
    createdAt: new Date().toISOString(),
    lastDeployedAt: new Date().toISOString(),
    logs: [
      `[${new Date().toISOString()}] Target: srv1630485.hstgr.cloud (Coolify)`,
      `[${new Date().toISOString()}] OS: Ubuntu 24.04`,
      `[${new Date().toISOString()}] Detected package.json, resolving to Node.js...`,
      `[${new Date().toISOString()}] Paper mode enabled by default for safety.`,
      `[${new Date().toISOString()}] Container deployed and started.`,
      `[${new Date().toISOString()}] Service responded 200 OK on Port 3000.`
    ],
    envs: [
      { key: 'BINANCE_TESTNET', value: 'true', required: true, secret: false, description: 'Connect to Binance testnet' },
      { key: 'PAPER_MODE', value: 'true', required: true, secret: false, description: 'Disable actual trading execution' },
      { key: 'NODE_ENV', value: 'production', required: true, secret: false, description: 'Node environment' },
      { key: 'BINANCE_API_KEY', value: '', required: false, secret: true, description: 'API Key from Binance' },
      { key: 'BINANCE_SECRET', value: '', required: false, secret: true, description: 'Secret Key from Binance' },
      { key: 'TRADING_PAIRS', value: 'BTCUSDT,ETHUSDT', required: true, secret: false, description: 'Comma separated list of pairs to trade' },
      { key: 'STRATEGY', value: 'MACD_RSI_CROSS', required: true, secret: false, description: 'Active trading strategy' },
      { key: 'MAX_POSITION_SIZE_USDT', value: '100', required: true, secret: false, description: 'Max position size per pair' },
      { key: 'STOP_LOSS_PCT', value: '2.5', required: true, secret: false, description: 'Global stop loss percentage' },
      { key: 'TAKE_PROFIT_PCT', value: '5.0', required: true, secret: false, description: 'Global take profit percentage' },
      { key: 'LOG_LEVEL', value: 'info', required: false, secret: false, description: 'Logging verbosity' },
      { key: 'VERBOSE_LOGGING', value: 'false', required: false, secret: false, description: 'Additional debug logs' },
    ],
    metrics: {
      totalTrades: 124,
      winRate: '68.5%',
      pnl: '+$432.50',
      activePairs: ['BTCUSDT', 'ETHUSDT'],
      dailyVolume: '$1,240.00'
    }
  }]);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const selectedService = services.find(s => s.id === selectedServiceId) || null;

  const navigateTo = (view: ViewState, id?: string) => {
    setCurrentView(view);
    if (id) setSelectedServiceId(id);
    else setSelectedServiceId(null);
    setIsMobileMenuOpen(false);
  };

  const handleUpdateService = (updated: Service) => {
    setServices(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const handleDeployComplete = (newService: Service) => {
    setServices(prev => [newService, ...prev]);
    navigateTo('SERVICE_DETAIL', newService.id);
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-50 font-sans overflow-hidden">
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-950 absolute w-full z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-zinc-950" />
          </div>
          <span className="font-semibold tracking-tight">DeployAdmin</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-zinc-400">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar - Desktop & Mobile */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-10 w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col transition-transform duration-300 md:relative md:translate-x-0",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="hidden md:flex items-center gap-3 h-16 shrink-0 px-6 border-b border-zinc-800">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-zinc-950" />
          </div>
          <span className="font-semibold tracking-tight text-zinc-100">DeployAdmin</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto mt-16 md:mt-0">
          <button 
            onClick={() => navigateTo('DASHBOARD')}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              currentView === 'DASHBOARD' ? "bg-zinc-800 text-white" : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
            )}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>
          <button 
            onClick={() => navigateTo('WIZARD')}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              currentView === 'WIZARD' ? "bg-zinc-800 text-white" : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
            )}
          >
            <Plus className="w-5 h-5" />
            Add Integration
          </button>
          
          <div className="pt-6 pb-2">
            <span className="px-3 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Services</span>
          </div>
          
          {services.map(service => (
            <button
              key={service.id}
              onClick={() => navigateTo('SERVICE_DETAIL', service.id)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors group",
                currentView === 'SERVICE_DETAIL' && selectedServiceId === service.id 
                  ? "bg-zinc-800 text-white" 
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
              )}
            >
              <div className="flex items-center gap-3 truncate">
                <Server className="w-4 h-4 shrink-0" />
                <span className="truncate">{service.name}</span>
              </div>
              <div className={cn("w-2 h-2 rounded-full shrink-0", service.status === 'running' ? "bg-emerald-500" : "bg-red-500")} />
            </button>
          ))}
          {services.length === 0 && (
             <div className="px-3 py-2 text-xs text-zinc-600">No active services</div>
          )}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-400 rounded-lg hover:bg-zinc-900 hover:text-zinc-200 transition-colors">
            <Settings className="w-5 h-5" />
            Global Settings
          </button>
          <button className="w-full mt-1 flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-400 rounded-lg hover:bg-zinc-900 hover:text-zinc-200 transition-colors">
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-[#09090b] relative pt-16 md:pt-0">
        <AnimatePresence mode="wait">
          {currentView === 'DASHBOARD' && (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full">
               <DashboardView 
                 services={services} 
                 onSelectService={(id) => navigateTo('SERVICE_DETAIL', id)}
                 onDeployNew={() => navigateTo('WIZARD')} 
               />
            </motion.div>
          )}

          {currentView === 'WIZARD' && (
            <motion.div key="wizard" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="h-full">
               <DeployWizardView 
                 onCancel={() => navigateTo('DASHBOARD')}
                 onDeployComplete={handleDeployComplete}
               />
            </motion.div>
          )}

          {currentView === 'SERVICE_DETAIL' && selectedService && (
            <motion.div key="detail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="h-full">
               <ServiceDetailView 
                 service={selectedService} 
                 onUpdateService={handleUpdateService}
                 onBack={() => navigateTo('DASHBOARD')}
               />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}


