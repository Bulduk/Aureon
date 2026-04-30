import React from 'react';
import { motion } from 'motion/react';
import { Activity, Server, Box, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { Service } from '../types';
import { cn } from '../lib/utils';

interface Props {
  services: Service[];
  onSelectService: (id: string) => void;
  onDeployNew: () => void;
}

export function DashboardView({ services, onSelectService, onDeployNew }: Props) {
  const runningCount = services.filter(s => s.status === 'running').length;
  
  return (
    <div className="p-8 max-w-7xl mx-auto w-full animate-in fade-in duration-300">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-1">Dashboard</h1>
          <p className="text-sm text-zinc-400">Overview of your automated integrations and deployments.</p>
        </div>
        <button 
          onClick={onDeployNew}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold rounded-lg transition-colors flex items-center gap-2"
        >
          Add Integration
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
               <Activity className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-medium text-zinc-400">Active Services</h3>
          </div>
          <div className="text-3xl font-bold text-zinc-50">{runningCount} <span className="text-lg text-zinc-500 font-normal">/ {services.length}</span></div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
               <Server className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-medium text-zinc-400">Connected VPS</h3>
          </div>
          <div className="text-3xl font-bold text-zinc-50">1</div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400">
               <Box className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-medium text-zinc-400">Pending Actions</h3>
          </div>
          <div className="text-3xl font-bold text-zinc-50">0</div>
        </div>
      </div>

      {/* Services List */}
      <div>
        <h2 className="text-lg font-semibold text-zinc-100 mb-4">Recent Integrations</h2>
        
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-x-auto">
          {services.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 text-sm">
              No integrations found. Click "Add Integration" to start.
            </div>
          ) : (
            <div className="min-w-[800px]">
              <table className="w-full text-left border-collapse">
                <thead>
                <tr className="border-b border-zinc-800 text-xs uppercase tracking-wider text-zinc-500 bg-zinc-950/50">
                  <th className="p-4 font-medium">Service Name</th>
                  <th className="p-4 font-medium">Target</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Uptime</th>
                  <th className="p-4 font-medium">Last Deploy</th>
                  <th className="p-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-zinc-800/50">
                {services.map(service => (
                  <tr key={service.id} className="hover:bg-zinc-800/20 transition-colors group">
                    <td className="p-4">
                      <div className="font-medium text-zinc-200 mb-0.5">{service.name}</div>
                      <div className="text-xs text-zinc-500">{service.repo}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-zinc-300">{service.server}</div>
                      <div className="text-xs text-zinc-500 font-mono">{service.ip}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {service.status === 'running' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                           <XCircle className="w-4 h-4 text-red-400" />
                        )}
                        <span className="capitalize text-zinc-300">{service.status}</span>
                      </div>
                    </td>
                    <td className="p-4 text-zinc-400">{service.uptime}</td>
                    <td className="p-4 text-zinc-400">{new Date(service.lastDeployedAt).toLocaleDateString()}</td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => onSelectService(service.id)}
                        className="p-2 bg-zinc-800 group-hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors inline-flex"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
