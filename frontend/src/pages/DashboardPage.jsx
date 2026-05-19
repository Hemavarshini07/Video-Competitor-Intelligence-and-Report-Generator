import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { 
  BarChart, Bar, 
  LineChart, Line, 
  AreaChart, Area,
  XAxis, YAxis, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  CartesianGrid 
} from 'recharts';
import { 
  Presentation, 
  ArrowLeft, 
  Download, 
  Share2, 
  Copy, 
  Check, 
  Trophy, 
  UserCheck, 
  Activity, 
  Calendar,
  Layers, 
  Flame, 
  AlertTriangle,
  Lightbulb, 
  TrendingUp, 
  CheckCircle,
  MessageSquare,
  Send,
  X,
  Play,
  Sun,
  Moon
} from 'lucide-react';

export const DashboardPage = () => {
  const {
    theme,
    toggleTheme,
    reportData,
    triggerPPTDownload,
    resetAnalysis
  } = useApp();

  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'charts', 'videos', 'ai'
  
  // Floating AI Chat states
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', text: "Hello! I am your ViraLens AI YouTube Growth Strategist. I have reviewed your competitive intelligence matrix. Ask me anything about gaps, benchmarks, or tactical roadmap directions!" }
  ]);
  const [chatInput, setChatInput] = useState('');

  if (!reportData) return null;

  const { primary_company, channels, ai_analysis } = reportData;

  // Extract key summary items
  const sortedChannels = [...channels].sort((a, b) => b.score - a.score);
  const winner = sortedChannels[0];
  const primaryCh = channels.find(c => c.is_primary) || channels[0];

  // Map data for Recharts
  const chartData = channels.map(c => ({
    name: c.company_name,
    subscribers: c.subscriber_count,
    uploads: c.video_count,
    viewsPerVideo: c.metrics.avg_views,
    engagementRate: parseFloat(c.metrics.avg_engagement_rate.toFixed(2)),
    consistency: c.metrics.posting_consistency_score,
    score: c.score,
    isPrimary: c.is_primary
  }));

  // Handle report ID copying
  const handleCopyLink = () => {
    navigator.clipboard.writeText(reportData.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Compile all videos for list
  const allVideos = [];
  channels.forEach(ch => {
    ch.videos.forEach(v => {
      allVideos.push({
        ...v,
        company_name: ch.company_name,
        is_primary: ch.is_primary
      });
    });
  });
  // Sort videos by views
  const topVideos = [...allVideos].sort((a, b) => b.view_count - a.view_count).slice(0, 8);

  // Dynamic consulting Chat bot logic
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    const nextMessages = [...chatMessages, { role: 'user', text: userMsg }];
    setChatMessages(nextMessages);
    setChatInput('');

    // Generate responsive strategist response based on keywords and report stats
    setTimeout(() => {
      let reply = "";
      const text = userMsg.toLowerCase();

      if (text.includes('winner') || text.includes('dominate') || text.includes('best')) {
        reply = `The competitive landscape is dominated by **${winner.company_name}** with a final score of **${winner.score}/100**. They hold **${winner.subscriber_count.toLocaleString()} subscribers** and outperform others with an engagement rate of **${winner.metrics.avg_engagement_rate.toFixed(2)}%**.`;
      } else if (text.includes('gap') || text.includes('missing') || text.includes('weakness')) {
        reply = `Our gap analysis indicates that **${primary_company}** suffers primarily from: \n1. **Posting Consistency**: Gaps between uploads average **${primaryCh.metrics.upload_frequency_days} days**.\n2. **Content Format**: Underutilization of Shorts, which represent only **${primaryCh.metrics.shorts_ratio}%** of channel content. \nWe recommend aligning content with the winning theme: **'${winner.metrics.primary_theme}'**.`;
      } else if (text.includes('recommend') || text.includes('strategy') || text.includes('grow')) {
        reply = `Based on the analytics, here is your 3-step growth roadmap:\n1. Lock in a strict **${primaryCh.metrics.best_posting_cadence}** posting schedule.\n2. Incorporate vibrant vertical videos (Shorts) to capture mobile traffic.\n3. Integrate pinned engagement triggers in the comments to boost your **${primaryCh.metrics.avg_engagement_rate.toFixed(2)}%** engagement rate.`;
      } else if (text.includes('score') || text.includes('weights') || text.includes('rank')) {
        reply = `The scores are calculated using a weighted marketing model: Engagement (30%), Average Views (20%), Consistency (20%), Subscriber Base (15%), and Content Diversity (15%). Small channels with vibrant engagement can easily rank higher than inactive giants!`;
      } else {
        reply = `Fascinating question! Looking at **${primary_company}** (Score: ${primaryCh.score}/100) vs **${winner.company_name}** (Score: ${winner.score}/100), the data shows that scaling average views (currently **${primaryCh.metrics.avg_views.toLocaleString()}**) is directly bound to establishing thumbnail uniformity and resolving your upload interval consistency. How can I help you detail these steps?`;
      }

      setChatMessages(prev => [...prev, { role: 'assistant', text: reply }]);
    }, 1000);
  };

  // Custom styled recharts tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-brand-card/95 border border-brand-border p-3.5 rounded-xl shadow-glass backdrop-blur-md">
          <p className="text-xs font-bold text-brand-cyber uppercase tracking-wider mb-1">{label}</p>
          {payload.map((item, idx) => (
            <p key={idx} className="text-xs text-brand-text font-medium">
              <span className="text-brand-muted">{item.name}: </span>
              {typeof item.value === 'number' && item.value > 100 
                ? item.value.toLocaleString() 
                : item.value}
              {item.name.includes('Rate') && '%'}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col font-sans transition-colors duration-300">
      
      {/* Top Navbar */}
      <nav className="w-full bg-brand-card/30 border-b border-brand-border/40 px-6 py-4 flex justify-between items-center backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center space-x-6">
          <button 
            onClick={resetAnalysis}
            className="flex items-center space-x-1.5 text-xs font-semibold text-brand-muted hover:text-brand-cyber transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>New Benchmark</span>
          </button>
          
          <div className="h-4 w-px bg-brand-border/60" />
          
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-lg tracking-tight font-sans">VIRALENS</span>
            <span className="text-[10px] bg-brand-cyber/15 border border-brand-cyber/30 px-2 py-0.5 rounded text-brand-cyber font-bold uppercase tracking-wider">
              Matrix Complete
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Report ID display */}
          <div className="hidden lg:flex items-center space-x-2 bg-brand-card/60 border border-brand-border rounded-xl px-3 py-1.5">
            <span className="text-xs text-brand-muted font-mono select-all">ID: {reportData.id.slice(0, 8)}...</span>
            <button 
              onClick={handleCopyLink}
              className="text-brand-muted hover:text-brand-cyber transition-colors"
              title="Copy Full Report ID"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-brand-success" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Download PPT */}
          <button 
            onClick={triggerPPTDownload}
            className="bg-brand-cyber text-brand-bg hover:bg-brand-cyber/80 font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-cyber-glow flex items-center space-x-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PPT Report</span>
          </button>

          {/* Theme switcher */}
          <button 
            onClick={toggleTheme}
            className="p-2 bg-brand-card border border-brand-border hover:border-brand-cyber/50 rounded-xl transition-all"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-brand-amber" /> : <Moon className="w-4 h-4 text-brand-cyber" />}
          </button>
        </div>
      </nav>

      {/* Main Content Dashboard Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        
        {/* Header Title Grid */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black font-sans tracking-tight">
              YouTube Competitor Intelligence Report
            </h1>
            <p className="text-brand-muted text-sm font-sans mt-1">
              Custom-styled competitive audit analyzing <strong className="text-brand-cyber font-medium">{primary_company}</strong> against competitors.
            </p>
          </div>
          
          {/* Dashboard Tabs */}
          <div className="flex bg-brand-card/50 border border-brand-border/60 rounded-xl p-1 overflow-x-auto w-full md:w-auto">
            {[
              { id: 'overview', label: 'Executive Overview' },
              { id: 'charts', label: 'Analytics Charts' },
              { id: 'videos', label: 'Top Uploads' },
              { id: 'ai', label: 'AI Advisory' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'bg-brand-cyber text-brand-bg shadow-cyber-glow font-bold' 
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ================================================= */}
        {/* TAB 1: EXECUTIVE OVERVIEW */}
        {/* ================================================= */}
        {activeTab === 'overview' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Top 3 Executive Metrics cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Winner Card */}
              <div className="bg-gradient-to-tr from-brand-card via-brand-card to-brand-amber/5 border border-brand-border rounded-2xl p-5 shadow-glass relative overflow-hidden glass-card">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-amber/5 rounded-full blur-2xl -z-10" />
                <Trophy className="w-8 h-8 text-brand-amber mb-4" />
                <span className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">Market Authority Leader</span>
                <h3 className="text-2xl font-black font-sans text-brand-text mt-1 truncate">{winner.company_name}</h3>
                <p className="text-xs text-brand-muted mt-2 font-sans">
                  Dominating with a competitive rank score of <strong className="text-brand-amber font-bold">{winner.score}/100</strong>.
                </p>
              </div>

              {/* Engagement Peak Card */}
              <div className="bg-gradient-to-tr from-brand-card via-brand-card to-brand-cyber/5 border border-brand-border rounded-2xl p-5 shadow-glass relative overflow-hidden glass-card">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-cyber/5 rounded-full blur-2xl -z-10" />
                <Activity className="w-8 h-8 text-brand-cyber mb-4" />
                <span className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">Highest Active Engagement</span>
                {(() => {
                  const sortedEr = [...channels].sort((a,b) => b.metrics.avg_engagement_rate - a.metrics.avg_engagement_rate);
                  return (
                    <>
                      <h3 className="text-2xl font-black font-sans text-brand-text mt-1 truncate">{sortedEr[0].company_name}</h3>
                      <p className="text-xs text-brand-muted mt-2 font-sans">
                        Achieved a peak engagement rate of <strong className="text-brand-cyber font-bold">{sortedEr[0].metrics.avg_engagement_rate.toFixed(2)}%</strong> across latest uploads.
                      </p>
                    </>
                  );
                })()}
              </div>

              {/* Consistency Peak Card */}
              <div className="bg-gradient-to-tr from-brand-card via-brand-card to-[#e0aaff]/5 border border-brand-border rounded-2xl p-5 shadow-glass relative overflow-hidden glass-card">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#e0aaff]/5 rounded-full blur-2xl -z-10" />
                <Calendar className="w-8 h-8 text-[#e0aaff] mb-4" />
                <span className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">Posting Cadence Leader</span>
                {(() => {
                  const sortedCon = [...channels].sort((a,b) => b.metrics.posting_consistency_score - a.metrics.posting_consistency_score);
                  return (
                    <>
                      <h3 className="text-2xl font-black font-sans text-brand-text mt-1 truncate">{sortedCon[0].company_name}</h3>
                      <p className="text-xs text-brand-muted mt-2 font-sans">
                        Strict calendar discipline with consistency calibration of <strong className="text-[#e0aaff] font-bold">{sortedCon[0].metrics.posting_consistency_score}/100</strong>.
                      </p>
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Comprehensive Competitor Table */}
            <div className="bg-brand-card/60 border border-brand-border rounded-3xl p-6 shadow-glass glass-card">
              <h3 className="text-lg font-bold font-sans mb-4 flex items-center space-x-2">
                <Layers className="w-5 h-5 text-brand-cyber" />
                <span>Competitive Landscape Matrix</span>
              </h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-brand-border/40 text-brand-muted uppercase tracking-wider font-semibold">
                      <th className="py-3.5 px-4">Company</th>
                      <th className="py-3.5 px-4">Channel Title</th>
                      <th className="py-3.5 px-4 text-right">Subscribers</th>
                      <th className="py-3.5 px-4 text-right">Uploads</th>
                      <th className="py-3.5 px-4 text-right">Total Views</th>
                      <th className="py-3.5 px-4 text-right">Avg Views/Video</th>
                      <th className="py-3.5 px-4 text-right">Engagement Rate</th>
                      <th className="py-3.5 px-4 text-right">Consistency</th>
                      <th className="py-3.5 px-4 text-right text-brand-cyber">Rank Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedChannels.map((c, idx) => (
                      <tr 
                        key={c.id} 
                        className={`border-b border-brand-border/20 transition-colors hover:bg-brand-border/10 ${
                          c.is_primary ? 'bg-brand-cyber/5 font-semibold' : 'bg-transparent'
                        }`}
                      >
                        <td className="py-4 px-4 flex items-center space-x-2">
                          <span className="font-sans font-bold text-sm text-brand-text">
                            {c.company_name}
                          </span>
                          {c.is_primary && (
                            <span className="text-[9px] bg-brand-cyber/20 border border-brand-cyber/40 px-1.5 py-0.5 rounded text-brand-cyber font-black uppercase">
                              Primary
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4 font-sans text-brand-muted max-w-[150px] truncate">{c.channel_title}</td>
                        <td className="py-4 px-4 text-right font-sans">{c.subscriber_count.toLocaleString()}</td>
                        <td className="py-4 px-4 text-right font-sans">{c.video_count.toLocaleString()}</td>
                        <td className="py-4 px-4 text-right font-sans">{c.view_count.toLocaleString()}</td>
                        <td className="py-4 px-4 text-right font-sans">{c.metrics.avg_views.toLocaleString()}</td>
                        <td className="py-4 px-4 text-right font-sans text-brand-cyber">{c.metrics.avg_engagement_rate.toFixed(2)}%</td>
                        <td className="py-4 px-4 text-right font-sans">{c.metrics.posting_consistency_score}/100</td>
                        <td className="py-4 px-4 text-right font-bold text-sm font-sans text-brand-amber">{c.score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Executive AI Summary Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Executive Summary */}
              <div className="bg-brand-card/60 border border-brand-border rounded-3xl p-6 glass-card">
                <h4 className="text-sm font-black uppercase tracking-wider text-brand-amber mb-4 font-sans flex items-center space-x-2">
                  <Trophy className="w-4 h-4" />
                  <span>Strategic Executive Summary</span>
                </h4>
                <p className="text-xs text-brand-text/90 leading-relaxed whitespace-pre-wrap font-sans font-light">
                  {ai_analysis.executive_summary?.replace(/\*\*/g, '').replace(/\*/g, '')}
                </p>
              </div>

              {/* Competitive Positioning */}
              <div className="bg-brand-card/60 border border-brand-border rounded-3xl p-6 glass-card">
                <h4 className="text-sm font-black uppercase tracking-wider text-brand-cyber mb-4 font-sans flex items-center space-x-2">
                  <UserCheck className="w-4 h-4" />
                  <span>Competitive Positioning Analysis</span>
                </h4>
                <p className="text-xs text-brand-text/90 leading-relaxed whitespace-pre-wrap font-sans font-light">
                  {ai_analysis.competitive_positioning?.replace(/\*\*/g, '').replace(/\*/g, '')}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================================================= */}
        {/* TAB 2: ANALYTICS CHARTS */}
        {/* ================================================= */}
        {activeTab === 'charts' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Chart 1: Subscriber Comparison */}
              <div className="bg-brand-card/60 border border-brand-border rounded-3xl p-6 shadow-glass glass-card">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-muted mb-6 font-sans">
                  Subscriber Market Share
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1c2541" opacity={0.3} />
                      <XAxis dataKey="name" stroke="#8c96aa" fontSize={10} tickLine={false} />
                      <YAxis stroke="#8c96aa" fontSize={10} tickLine={false} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Bar dataKey="subscribers" name="Subscribers" fill="#00b4d8" radius={[8, 8, 0, 0]} maxBarSize={45}>
                        {chartData.map((entry, index) => (
                          <motion.rect
                            key={`bar-${index}`}
                            fill={entry.isPrimary ? '#ffbf00' : '#00b4d8'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Average Views per Upload */}
              <div className="bg-brand-card/60 border border-brand-border rounded-3xl p-6 shadow-glass glass-card">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-muted mb-6 font-sans">
                  Average Views per Upload
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00b4d8" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#00b4d8" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1c2541" opacity={0.3} />
                      <XAxis dataKey="name" stroke="#8c96aa" fontSize={10} tickLine={false} />
                      <YAxis stroke="#8c96aa" fontSize={10} tickLine={false} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="viewsPerVideo" name="Average Views" stroke="#00b4d8" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 3: Engagement rates */}
              <div className="bg-brand-card/60 border border-brand-border rounded-3xl p-6 shadow-glass glass-card">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-muted mb-6 font-sans">
                  Audience Engagement Rates (%)
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1c2541" opacity={0.3} />
                      <XAxis dataKey="name" stroke="#8c96aa" fontSize={10} tickLine={false} />
                      <YAxis stroke="#8c96aa" fontSize={10} tickLine={false} unit="%" />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Bar dataKey="engagementRate" name="Engagement Rate (%)" fill="#e0aaff" radius={[8, 8, 0, 0]} maxBarSize={45}>
                        {chartData.map((entry, index) => (
                          <motion.rect
                            key={`bar-${index}`}
                            fill={entry.isPrimary ? '#ffbf00' : '#e0aaff'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 4: Posting Consistency */}
              <div className="bg-brand-card/60 border border-brand-border rounded-3xl p-6 shadow-glass glass-card">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-muted mb-6 font-sans">
                  Posting Consistency calibration (Score 0-100)
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1c2541" opacity={0.3} />
                      <XAxis dataKey="name" stroke="#8c96aa" fontSize={10} tickLine={false} />
                      <YAxis stroke="#8c96aa" fontSize={10} tickLine={false} domain={[0, 100]} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Line type="monotone" dataKey="consistency" name="Consistency Score" stroke="#ffbf00" strokeWidth={3} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================================================= */}
        {/* TAB 3: TOP UPLOADS SECTION */}
        {/* ================================================= */}
        {activeTab === 'videos' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold font-sans">
                Top Performing Uploads (Benchmark Stack)
              </h3>
              <p className="text-xs text-brand-muted font-sans">
                Sorted by total view volume across all benchmarked channels.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {topVideos.map((v, idx) => (
                <div 
                  key={v.id}
                  className="bg-brand-card/60 border border-brand-border hover:border-brand-cyber/40 rounded-2xl overflow-hidden shadow-glass transition-all duration-300 group glass-card"
                >
                  {/* Thumbnail container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-brand-bg">
                    {v.thumbnail_url ? (
                      <img 
                        src={v.thumbnail_url} 
                        alt={v.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-brand-border/10 text-brand-muted text-xs">
                        No Thumbnail
                      </div>
                    )}
                    
                    <div className="absolute top-2 left-2 bg-brand-bg/85 border border-brand-border/60 rounded px-1.5 py-0.5 text-[9px] font-bold text-brand-amber">
                      #{idx + 1} View
                    </div>

                    <div className="absolute bottom-2 right-2 bg-brand-bg/85 border border-brand-border/60 rounded px-1.5 py-0.5 text-[9px] font-mono text-brand-text">
                      {v.duration.replace('PT', '').replace('M', 'm ').replace('S', 's')}
                    </div>
                  </div>

                  {/* Video meta */}
                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between text-[10px] text-brand-muted">
                      <span className="font-bold text-brand-cyber uppercase tracking-wider">{v.company_name}</span>
                      <span>{new Date(v.published_at).toLocaleDateString()}</span>
                    </div>

                    <h4 className="text-xs font-bold leading-normal truncate-2-lines text-brand-text font-sans group-hover:text-brand-cyber transition-colors h-9 overflow-hidden">
                      {v.title}
                    </h4>

                    {/* Stats mini bar */}
                    <div className="grid grid-cols-2 gap-2 border-t border-brand-border/20 pt-2.5 text-[10px] text-brand-muted">
                      <div>
                        <span className="block text-brand-text font-semibold">{v.view_count.toLocaleString()}</span>
                        <span>Views</span>
                      </div>
                      <div>
                        <span className="block text-brand-text font-semibold">{v.like_count.toLocaleString()}</span>
                        <span>Likes</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ================================================= */}
        {/* TAB 4: AI STRATEGIC ADVISORY */}
        {/* ================================================= */}
        {activeTab === 'ai' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Grid for Gaps & recommendations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Gap Analysis */}
              <div className="bg-brand-card/60 border border-brand-border rounded-3xl p-6 shadow-glass relative overflow-hidden glass-card">
                <h3 className="text-lg font-black font-sans text-brand-danger mb-4 flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5" />
                  <span>Strategic Content Gaps</span>
                </h3>
                <p className="text-xs text-brand-text/90 leading-relaxed whitespace-pre-wrap font-sans font-light">
                  {ai_analysis.content_gaps?.replace(/\*\*/g, '').replace(/\*/g, '')}
                </p>
              </div>

              {/* Actionable Recommendations */}
              <div className="bg-brand-card/60 border border-brand-border rounded-3xl p-6 shadow-glass relative overflow-hidden glass-card">
                <h3 className="text-lg font-black font-sans text-brand-success mb-4 flex items-center space-x-2">
                  <Lightbulb className="w-5 h-5" />
                  <span>Actionable Advisory Roadmap</span>
                </h3>
                <p className="text-xs text-brand-text/90 leading-relaxed whitespace-pre-wrap font-sans font-light">
                  {ai_analysis.recommendations?.replace(/\*\*/g, '').replace(/\*/g, '')}
                </p>
              </div>
            </div>

            {/* Scorecard Rankings Justifications */}
            <div className="bg-brand-card/60 border border-brand-border rounded-3xl p-6 shadow-glass glass-card">
              <h3 className="text-lg font-bold font-sans text-brand-text mb-4 flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-brand-cyber" />
                <span>Calibrated Standings & AI Justification</span>
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                {/* Visual Rank scorecards */}
                <div className="lg:col-span-1 space-y-3">
                  {sortedChannels.map((c, idx) => (
                    <div 
                      key={c.id} 
                      className={`p-3.5 border rounded-2xl flex items-center justify-between ${
                        c.is_primary 
                          ? 'bg-brand-cyber/10 border-brand-cyber shadow-cyber-glow' 
                          : 'bg-brand-card border-brand-border'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 rounded-full bg-brand-bg flex items-center justify-center text-xs font-black text-brand-amber font-sans">
                          {idx + 1}
                        </div>
                        <div>
                          <h4 className="text-xs font-black font-sans text-brand-text truncate max-w-[120px]">{c.company_name}</h4>
                          <span className="text-[9px] text-brand-muted block font-sans">
                            ER: {c.metrics.avg_engagement_rate.toFixed(1)}% | Consist: {c.metrics.posting_consistency_score}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-brand-amber font-black block font-sans">{c.score}</span>
                        <span className="text-[8px] text-brand-muted uppercase font-bold block tracking-wider font-sans">Score</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Narrative justification text */}
                <div className="lg:col-span-2 border-t lg:border-t-0 lg:border-l border-brand-border/40 pt-4 lg:pt-0 lg:pl-6">
                  <span className="text-[10px] text-brand-muted uppercase font-bold tracking-wider font-sans block mb-2">Narrative Calibrations Justification</span>
                  <p className="text-xs text-brand-text/90 leading-relaxed whitespace-pre-wrap font-sans font-light">
                    {ai_analysis.ranking_justification?.replace(/\*\*/g, '').replace(/\*/g, '')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

      </main>

      {/* Floating AI Growth Assistant Panel (Bonus Feature) */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {chatOpen ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="bg-brand-card/95 backdrop-blur-2xl border border-brand-border rounded-3xl w-[320px] sm:w-[360px] h-[450px] shadow-glass flex flex-col overflow-hidden glass-card"
            >
              {/* Header */}
              <div className="p-4 bg-brand-bg/60 border-b border-brand-border/60 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-cyber animate-pulse" />
                  <span className="text-xs font-black uppercase tracking-wider font-sans text-brand-text">AI Growth Strategist</span>
                </div>
                <button 
                  onClick={() => setChatOpen(false)}
                  className="p-1 text-brand-muted hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Message Scroll */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`max-w-[80%] rounded-2xl px-3 py-2 leading-relaxed whitespace-pre-wrap font-sans font-light ${
                        msg.role === 'user' 
                          ? 'bg-brand-cyber text-brand-bg font-semibold' 
                          : 'bg-brand-bg border border-brand-border text-brand-text'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Form */}
              <form onSubmit={handleSendMessage} className="p-3 bg-brand-bg/40 border-t border-brand-border/60 flex space-x-2">
                <input
                  type="text"
                  placeholder="Ask a strategic benchmark question..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 bg-brand-bg border border-brand-border focus:border-brand-cyber rounded-xl px-3 py-2 outline-none text-xs text-brand-text font-sans placeholder-brand-muted/70"
                />
                <button 
                  type="submit"
                  className="bg-brand-cyber text-brand-bg p-2 rounded-xl hover:bg-brand-cyber/85 shadow-cyber-glow transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setChatOpen(true)}
              className="bg-gradient-to-tr from-brand-cyber to-brand-amber p-3.5 rounded-full shadow-cyber-glow hover:shadow-amber-glow flex items-center justify-center text-brand-bg"
            >
              <MessageSquare className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};
export default DashboardPage;
