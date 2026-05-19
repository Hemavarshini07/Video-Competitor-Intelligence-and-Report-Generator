import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Sparkles, RefreshCw, BarChart2, CheckCircle2 } from 'lucide-react';

export const LoadingPage = () => {
  const { loadingStep, loadingText, primaryCompany } = useApp();

  const stepsList = [
    'Competitive Handshake API Connection',
    'Gathering Channel Uploads & Video History',
    'Executing Engagement Metric Algorithms',
    'Compiling Competitor Weighted Scoring Standings',
    'Invoking AI Strategic Content Gaps Analyzer',
    'Structuring Strategic Opportunity Mapping',
    'Programmatically Compiling Widescreen PPT Slide Deck',
    'Packaging Report and Launching Dashboard'
  ];

  // Calculate standard percentage
  const totalSteps = stepsList.length;
  const progressPercent = Math.min(100, Math.round(((loadingStep + 1) / totalSteps) * 100));

  return (
    <div className="min-h-screen gradient-bg-animate relative flex flex-col items-center justify-center text-brand-text px-4 py-8 overflow-hidden">
      
      {/* Background Matrix/Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3a506b0d_1px,transparent_1px),linear-gradient(to_bottom,#3a506b0d_1px,transparent_1px)] bg-[size:32px_32px] -z-20" />
      
      {/* Floating Glowing Particle Orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-cyber/15 rounded-full blur-3xl -z-10 animate-pulse" />

      {/* Main Container */}
      <div className="w-full max-w-2xl flex flex-col items-center text-center">
        
        {/* Core Spinning Loader */}
        <div className="relative mb-12">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'linear' }}
            className="w-32 h-32 rounded-full border-4 border-dashed border-brand-cyber/30 border-t-brand-cyber flex items-center justify-center p-3"
          >
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
              className="w-20 h-20 rounded-full border-4 border-dotted border-brand-amber/30 border-t-brand-amber flex items-center justify-center"
            >
              <BarChart2 className="w-8 h-8 text-brand-cyber animate-pulse" />
            </motion.div>
          </motion.div>

          {/* Core Percent Bubble */}
          <div className="absolute -bottom-3 -right-3 px-3 py-1 bg-brand-card border border-brand-border rounded-full shadow-cyber-glow text-xs font-black text-brand-cyber font-sans">
            {progressPercent}%
          </div>
        </div>

        {/* Brand/Subtitle tags */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="inline-flex items-center space-x-1.5 bg-brand-cyber/10 border border-brand-cyber/30 px-3.5 py-1 rounded-full text-brand-cyber text-xs font-semibold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scanning: {primaryCompany}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-sans mb-3 text-brand-text">
            Compiling Market Intelligence Matrix
          </h2>

          <p className="text-brand-muted text-sm sm:text-base font-sans max-w-lg mx-auto font-light leading-relaxed animate-pulse">
            {loadingText}
          </p>
        </motion.div>

        {/* Visual Progress bar */}
        <div className="w-full bg-brand-card/40 border border-brand-border/40 rounded-full h-3 mb-10 overflow-hidden p-0.5 glass-card">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.8 }}
            className="h-full bg-gradient-to-r from-brand-cyber via-[#00f5ff] to-brand-amber rounded-full shadow-cyber-glow"
          />
        </div>

        {/* Stepped Timeline Checklist Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full bg-brand-card/65 border border-brand-border rounded-3xl p-6 shadow-glass text-left glass-card"
        >
          <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-4 font-sans flex items-center justify-between">
            <span>Orchestration Execution Logs</span>
            <span className="flex items-center space-x-1.5 text-brand-cyber animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Calibrating...</span>
            </span>
          </h3>

          <div className="space-y-3.5">
            {stepsList.map((step, idx) => {
              const isDone = loadingStep > idx;
              const isActive = loadingStep === idx;
              const isPending = loadingStep < idx;

              return (
                <div 
                  key={idx} 
                  className={`flex items-center justify-between p-2.5 rounded-xl transition-all duration-300 ${
                    isActive ? 'bg-brand-cyber/5 border border-brand-cyber/20 shadow-cyber-glow' : 'bg-transparent border border-transparent'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-brand-success flex-shrink-0" />
                    ) : isActive ? (
                      <div className="w-4 h-4 rounded-full border-2 border-brand-cyber border-t-transparent animate-spin flex-shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-brand-border flex-shrink-0" />
                    )}
                    <span className={`text-xs font-sans ${
                      isDone ? 'text-brand-text/75 line-through font-light' : isActive ? 'text-brand-cyber font-bold' : 'text-brand-muted/60'
                    }`}>
                      {step}
                    </span>
                  </div>
                  
                  {isDone ? (
                    <span className="text-[10px] uppercase font-bold text-brand-success font-sans">Done</span>
                  ) : isActive ? (
                    <span className="text-[10px] uppercase font-bold text-brand-cyber font-sans animate-pulse">Active</span>
                  ) : (
                    <span className="text-[10px] uppercase font-bold text-brand-muted/30 font-sans">Pending</span>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
export default LoadingPage;
