import { useEffect, useRef } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';

interface TerminalProps {
  logs: string[];
  status: 'running' | 'success' | 'failed' | 'idle';
}

export function Terminal({ logs, status }: TerminalProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="flex flex-col bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900/50">
        <div className="flex items-center gap-2 text-zinc-400">
          <TerminalIcon className="w-4 h-4" />
          <span className="text-xs font-medium uppercase tracking-wider">Build & Runtime Logs</span>
        </div>
        <div className="flex items-center gap-2">
          {status === 'running' && (
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          )}
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
          </div>
        </div>
      </div>
      <div 
        ref={containerRef}
        className="p-4 h-64 overflow-y-auto font-mono text-[13px] leading-relaxed text-zinc-300 space-y-1.5 scroll-smooth"
      >
        {logs.length === 0 ? (
          <span className="text-zinc-600">Waiting for deployment to start...</span>
        ) : (
          logs.map((log, i) => {
            const isError = log.toLowerCase().includes('error') || log.toLowerCase().includes('failed');
            const isSuccess = log.toLowerCase().includes('success') || log.toLowerCase().includes('done');
            let colorClass = 'text-zinc-300';
            if (isError) colorClass = 'text-red-400';
            else if (isSuccess) colorClass = 'text-emerald-400';
            
            return (
              <div key={i} className={`break-words ${colorClass}`}>
                <span className="text-zinc-600 mr-2 opacity-50">
                  {new Date().toISOString().split('T')[1].substring(0, 8)}
                </span>
                {log}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
