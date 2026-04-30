import React, { useState } from 'react';
import { Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';

interface EnvVar {
  key: string;
  value: string;
  required: boolean;
  description?: string;
}

interface EnvFormProps {
  vars: EnvVar[];
  onSubmit: (vars: EnvVar[]) => void;
}

export function EnvForm({ vars, onSubmit }: EnvFormProps) {
  const [formData, setFormData] = useState<EnvVar[]>(vars);
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());

  React.useEffect(() => {
    setFormData(vars);
  }, [vars]);

  const handleChange = (key: string, value: string) => {
    setFormData(prev => prev.map(v => v.key === key ? { ...v, value } : v));
  };

  const toggleVisibility = (key: string) => {
    setVisibleKeys(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const allRequiredFilled = formData.every(v => !v.required || v.value.trim().length > 0);

  return (
    <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-xl w-full max-w-2xl">
      <div className="flex items-start gap-4 mb-6">
        <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center flex-shrink-0 text-orange-400">
          <Lock className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-medium text-zinc-50">Environment Variables Required</h3>
          <p className="text-sm text-zinc-400 mt-1">
            We detected missing configuration. Please provide these secrets to continue deployment.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {formData.map((env) => (
          <div key={env.key} className="space-y-1.5">
            <label className="flex items-center gap-2 text-sm font-medium text-zinc-300">
              {env.key}
              {env.required && <span className="text-red-400 text-xs px-1.5 py-0.5 rounded-md bg-red-400/10">Required</span>}
            </label>
            {env.description && (
               <p className="text-xs text-zinc-500 mb-2">{env.description}</p>
            )}
            <div className="relative">
              <input
                type={visibleKeys.has(env.key) ? 'text' : 'password'}
                value={env.value}
                onChange={(e) => handleChange(env.key, e.target.value)}
                placeholder={`Enter value for ${env.key}`}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => toggleVisibility(env.key)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                {visibleKeys.has(env.key) ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <AlertCircle className="w-4 h-4" />
          <span>Values are encrypted before saving.</span>
        </div>
        <button
          type="submit"
          disabled={!allRequiredFilled}
          className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-zinc-950 font-medium rounded-lg transition-colors flex items-center justify-center text-sm"
        >
          Save & Continue Deployment
        </button>
      </div>
    </form>
  );
}
