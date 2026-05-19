import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  Users, 
  Plus, 
  Trash2, 
  Key, 
  Sparkles, 
  Presentation, 
  BarChart3, 
  Sun, 
  Moon,
  Globe,
  Link as LinkIcon
} from 'lucide-react';

export const LandingPage = () => {
  const {
    theme,
    toggleTheme,
    primaryCompany,
    setPrimaryCompany,
    competitors,
    addCompetitorInput,
    removeCompetitorInput,
    handleCompetitorChange,
    youtubeKey,
    setYoutubeKey,
    geminiKey,
    setGeminiKey,
    openaiKey,
    setOpenaiKey,
    startAnalysis,
    loadSavedReport,
    error,
    setError
  } = useApp();

  const [showKeys, setShowKeys] = useState(false);
  const [reportSearchId, setReportSearchId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!primaryCompany.trim()) {
      setError('Please specify your primary company name.');
      return;
    }
    const activeComps = competitors.filter(c => c.trim() !== '');
    if (activeComps.length === 0) {
      setError('Please add at least one competitor company name.');
      return;
    }
    startAnalysis();
  };

  const handleSearchSavedReport = (e) => {
    e.preventDefault();
    if (reportSearchId.trim()) {
      loadSavedReport(reportSearchId.trim());
    }
  };

  return (
    <div className="min-h-screen gradient-bg-animate relative flex flex-col items-center justify-between text-brand-text px-4 py-8">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-cyber/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-amber/5 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center mb-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-3"
        >
          <div className="p-2.5 bg-gradient-to-tr from-brand-cyber to-brand-amber rounded-xl shadow-cyber-glow">
            <Sparkles className="w-6 h-6 text-brand-bg" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight font-sans">VIRALENS</span>
            <span className="text-xs block text-brand-cyber font-medium tracking-widest uppercase">Competitor Intelligence</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-4"
        >
          {/* Saved Report Search */}
          <form onSubmit={handleSearchSavedReport} className="hidden md:flex items-center bg-brand-card/60 border border-brand-border rounded-lg px-3 py-1.5 glass-card">
            <input 
              type="text" 
              placeholder="Search Report ID..." 
              value={reportSearchId}
              onChange={(e) => setReportSearchId(e.target.value)}
              className="bg-transparent text-sm outline-none w-44 placeholder-brand-muted text-brand-text font-sans"
            />
            <button type="submit" className="text-brand-cyber hover:text-white transition-colors text-xs font-semibold px-2 py-0.5 border border-brand-cyber/30 rounded-md">
              Load
            </button>
          </form>

          <button 
            onClick={toggleTheme}
            className="p-2.5 bg-brand-card/80 border border-brand-border hover:border-brand-cyber/50 rounded-xl transition-all shadow-glass"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-brand-amber" /> : <Moon className="w-5 h-5 text-brand-cyber" />}
          </button>
        </motion.div>
      </header>

      {/* Main Container */}
      <main className="w-full max-w-6xl flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 mb-16 z-10">
        
        {/* Left column: Hero Title & Description */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center lg:text-left flex flex-col justify-center max-w-xl"
        >
          <div className="inline-flex items-center space-x-2 bg-brand-cyber/10 border border-brand-cyber/30 px-3 py-1 rounded-full text-brand-cyber text-xs font-semibold tracking-wide mb-6 mx-auto lg:mx-0">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-Driven Competitive Benchmarking</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight font-sans mb-6">
            Generate Expert <span className="bg-gradient-to-r from-brand-cyber via-[#00f5ff] to-brand-amber bg-clip-text text-transparent">Competitor Intelligence</span> Report in Seconds
          </h1>

          <p className="text-brand-muted text-base sm:text-lg mb-8 leading-relaxed font-sans font-light">
            Instantly map and benchmark competitors on YouTube. Unlock posting consistency insights, engagement calibrations, gap analyses, and export a ready-to-present, custom-styled 10-slide PowerPoint pitch deck.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-brand-card/40 border border-brand-border rounded-2xl glass-card">
              <span className="block text-2xl font-bold text-brand-cyber font-sans">100%</span>
              <span className="text-xs text-brand-muted uppercase font-medium">Real-Time Data</span>
            </div>
            <div className="p-4 bg-brand-card/40 border border-brand-border rounded-2xl glass-card">
              <span className="block text-2xl font-bold text-brand-amber font-sans">10 Slides</span>
              <span className="text-xs text-brand-muted uppercase font-medium">PPTX Generation</span>
            </div>
            <div className="p-4 bg-brand-card/40 border border-brand-border rounded-2xl glass-card">
              <span className="block text-2xl font-bold text-[#e0aaff] font-sans">AI Core</span>
              <span className="text-xs text-brand-muted uppercase font-medium">Gap Analysis</span>
            </div>
          </div>
        </motion.div>

        {/* Right column: Form */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full max-w-lg bg-brand-card/60 backdrop-blur-xl border border-brand-border rounded-3xl p-6 sm:p-8 shadow-glass glass-card"
        >
          <h2 className="text-xl font-bold mb-6 flex items-center space-x-2 font-sans">
            <BarChart3 className="w-5 h-5 text-brand-cyber" />
            <span>Define Competitive Horizon</span>
          </h2>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-brand-danger/10 border border-brand-danger/30 text-brand-danger text-sm rounded-xl p-3 mb-6 font-sans font-medium"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Primary Company */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-brand-muted mb-2 font-sans">
                Your Company (Primary Target)
              </label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Corp"
                  value={primaryCompany}
                  onChange={(e) => setPrimaryCompany(e.target.value)}
                  className="w-full bg-brand-bg/50 border border-brand-border focus:border-brand-cyber focus:ring-1 focus:ring-brand-cyber rounded-2xl py-3 pl-11 pr-4 outline-none transition-all placeholder-brand-muted/70 text-brand-text font-sans"
                />
              </div>
            </div>

            {/* Competitors List */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-muted font-sans">
                  Competitors to Benchmark ({competitors.length}/4)
                </label>
                {competitors.length < 4 && (
                  <button
                    type="button"
                    onClick={addCompetitorInput}
                    className="text-brand-cyber hover:text-white text-xs font-semibold flex items-center space-x-1 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <AnimatePresence initial={false}>
                  {competitors.map((comp, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      className="relative flex items-center space-x-2"
                    >
                      <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted" />
                      <input
                        type="text"
                        required
                        placeholder={`Competitor #${idx + 1}`}
                        value={comp}
                        onChange={(e) => handleCompetitorChange(idx, e.target.value)}
                        className="w-full bg-brand-bg/50 border border-brand-border focus:border-brand-cyber focus:ring-1 focus:ring-brand-cyber rounded-2xl py-3 pl-11 pr-12 outline-none transition-all placeholder-brand-muted/70 text-brand-text font-sans"
                      />
                      
                      {competitors.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeCompetitorInput(idx)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-brand-muted hover:text-brand-danger transition-colors rounded-lg hover:bg-brand-bg/50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Advanced API Keys Collapse */}
            <div className="border-t border-brand-border pt-4">
              <button
                type="button"
                onClick={() => setShowKeys(!showKeys)}
                className="w-full flex justify-between items-center text-xs font-semibold text-brand-muted hover:text-brand-cyber uppercase tracking-wider transition-colors py-2"
              >
                <span className="flex items-center space-x-1.5">
                  <Key className="w-4 h-4" />
                  <span>Developer API Credentials (Optional)</span>
                </span>
                <span>{showKeys ? 'Collapse [-]' : 'Expand [+]'}</span>
              </button>

              <AnimatePresence>
                {showKeys && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 pt-3 overflow-hidden"
                  >
                    <div>
                      <input
                        type="password"
                        placeholder="YouTube Data API Key (v3)"
                        value={youtubeKey}
                        onChange={(e) => setYoutubeKey(e.target.value)}
                        className="w-full bg-brand-bg/50 border border-brand-border focus:border-brand-cyber rounded-xl py-2 px-3 text-xs outline-none transition-all text-brand-text placeholder-brand-muted/50 font-sans"
                      />
                    </div>
                    <div>
                      <input
                        type="password"
                        placeholder="Gemini API Key (Google GenAI)"
                        value={geminiKey}
                        onChange={(e) => setGeminiKey(e.target.value)}
                        className="w-full bg-brand-bg/50 border border-brand-border focus:border-brand-cyber rounded-xl py-2 px-3 text-xs outline-none transition-all text-brand-text placeholder-brand-muted/50 font-sans"
                      />
                    </div>
                    <div>
                      <input
                        type="password"
                        placeholder="OpenAI API Key (GPT-4)"
                        value={openaiKey}
                        onChange={(e) => setOpenaiKey(e.target.value)}
                        className="w-full bg-brand-bg/50 border border-brand-border focus:border-brand-cyber rounded-xl py-2 px-3 text-xs outline-none transition-all text-brand-text placeholder-brand-muted/50 font-sans"
                      />
                    </div>
                    <p className="text-[10px] text-brand-muted leading-relaxed font-sans">
                      💡 <strong>Note:</strong> If keys are omitted, the application uses an elite analytical simulator to generate incredibly realistic, statistically consistent competitor data so you can test all features (charts, AI reports, ppt downloads) seamlessly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full bg-gradient-to-r from-brand-cyber to-brand-amber text-brand-bg font-extrabold text-base py-4 rounded-2xl transition-all shadow-cyber-glow hover:shadow-amber-glow uppercase tracking-wider flex items-center justify-center space-x-2 font-sans"
            >
              <Presentation className="w-5 h-5" />
              <span>Generate Market Analysis</span>
            </motion.button>
          </form>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl flex flex-col sm:flex-row justify-between items-center border-t border-brand-border/30 pt-6 text-xs text-brand-muted">
        <p className="font-sans font-light mb-4 sm:mb-0">
          © 2026 ViraLens Systems. All rights reserved. Consulting-grade YouTube Benchmarking tool.
        </p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-brand-cyber transition-colors flex items-center space-x-1 font-sans">
            <Globe className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a href="#" className="hover:text-brand-cyber transition-colors flex items-center space-x-1 font-sans">
            <LinkIcon className="w-4 h-4" />
            <span>API Docs</span>
          </a>
        </div>
      </footer>
    </div>
  );
};
export default LandingPage;
