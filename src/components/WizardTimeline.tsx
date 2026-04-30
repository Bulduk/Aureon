import { Check, Loader2, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export type StepStatus = 'pending' | 'running' | 'success' | 'failed' | 'warning';

export interface TimelineStep {
  id: string;
  title: string;
  description: string;
  status: StepStatus;
}

interface WizardTimelineProps {
  steps: TimelineStep[];
}

export function WizardTimeline({ steps }: WizardTimelineProps) {
  return (
    <div className="flex flex-col space-y-6">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        
        return (
          <div key={step.id} className="relative flex gap-4">
            {/* Timeline Line */}
            {!isLast && (
              <div 
                className={cn(
                  "absolute left-[15px] top-10 bottom-[-24px] w-0.5",
                  step.status === 'success' ? "bg-emerald-500/50" : "bg-zinc-800"
                )} 
              />
            )}
            
            {/* Timeline Icon */}
            <div className="relative z-10 flex-shrink-0">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300",
                step.status === 'success' ? "bg-emerald-500 border-emerald-500 text-zinc-950" :
                step.status === 'running' ? "bg-zinc-900 border-emerald-500 text-emerald-500" :
                step.status === 'failed' ? "bg-red-500/20 border-red-500 text-red-500" :
                step.status === 'warning' ? "bg-orange-500/20 border-orange-500 text-orange-500" :
                "bg-zinc-900 border-zinc-800 text-zinc-600"
              )}>
                {step.status === 'success' && <Check className="w-4 h-4" />}
                {step.status === 'running' && <Loader2 className="w-4 h-4 animate-spin" />}
                {step.status === 'failed' && <X className="w-4 h-4" />}
                {step.status === 'warning' && <span className="text-sm font-bold">!</span>}
                {step.status === 'pending' && <span className="w-2 h-2 rounded-full bg-zinc-700" />}
              </div>
            </div>

            {/* Timeline Content */}
            <div className="flex-1 pb-2">
              <h4 className={cn(
                "text-sm font-medium transition-colors duration-300",
                step.status === 'success' ? "text-emerald-400" :
                step.status === 'running' ? "text-zinc-50" :
                "text-zinc-400"
              )}>
                {step.title}
              </h4>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                {step.description}
              </p>
              
              {/* Optional expanding content area for active steps */}
              {step.status === 'running' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3"
                >
                  <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-emerald-500 rounded-full origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
