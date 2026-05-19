import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AppContext = createContext();

// Detect local IP or host. Default backend is port 8000
const BACKEND_URL = 'http://localhost:8000';

export const AppProvider = ({ children }) => {
  const [screen, setScreen] = useState('landing'); // 'landing', 'loading', 'dashboard'
  const [theme, setTheme] = useState('dark');
  
  // Input states
  const [primaryCompany, setPrimaryCompany] = useState('');
  const [competitors, setCompetitors] = useState(['', '']);
  const [youtubeKey, setYoutubeKey] = useState('');
  const [geminiKey, setGeminiKey] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');
  
  // Loading status states
  const [loadingStep, setLoadingStep] = useState(0);
  const [loadingText, setLoadingText] = useState('');
  const [error, setError] = useState(null);
  
  // Report details
  const [reportId, setReportId] = useState(null);
  const [reportData, setReportData] = useState(null);

  // Sync theme with document class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const addCompetitorInput = () => {
    if (competitors.length < 4) {
      setCompetitors([...competitors, '']);
    }
  };

  const removeCompetitorInput = (index) => {
    const nextComps = competitors.filter((_, i) => i !== index);
    setCompetitors(nextComps.length > 0 ? nextComps : ['']);
  };

  const handleCompetitorChange = (index, value) => {
    const nextComps = [...competitors];
    nextComps[index] = value;
    setCompetitors(nextComps);
  };

  // Triggers report generation
  const startAnalysis = async () => {
    setError(null);
    setScreen('loading');
    setLoadingStep(0);
    setLoadingText('Initializing connection to competitive framework...');

    try {
      // 1. Submit report generation request
      const payload = {
        primary_company: primaryCompany,
        competitors: competitors.filter(c => c.trim() !== ''),
        youtube_api_key: youtubeKey.trim() || null,
        gemini_api_key: geminiKey.trim() || null,
        openai_api_key: openaiKey.trim() || null,
      };

      const response = await axios.post(`${BACKEND_URL}/api/generate-report`, payload);
      const newReportId = response.data.report_id;
      setReportId(newReportId);

      // Start polling for updates
      pollReportStatus(newReportId);
    } catch (err) {
      console.error('Error starting analysis:', err);
      setError(err.response?.data?.detail || 'Failed to submit report. Please verify connection to backend server.');
      setScreen('landing');
    }
  };

  // Polls backend until status is completed or failed
  const pollReportStatus = async (id) => {
    const steps = [
      'Establishing YouTube API Handshake...',
      'Collecting video uploads & historical views...',
      'Running Engagement & Consistency math matrices...',
      'Running weighted competitor score calibrations...',
      'Invoking AI Strategic Advisory Engine...',
      'Compiling multi-section Gap Analysis summaries...',
      'Programmatically generating Pitch Deck Slides...',
      'Finalizing PowerPoint report file downloads...',
      'Success! Packaging marketing insights dashboard...'
    ];

    let intervalId;
    let stepCounter = 0;

    // Simulate animated loading steps
    intervalId = setInterval(async () => {
      stepCounter = Math.min(stepCounter + 1, steps.length - 2);
      setLoadingStep(stepCounter);
      setLoadingText(steps[stepCounter]);

      try {
        const response = await axios.get(`${BACKEND_URL}/api/report/${id}`);
        const status = response.data.status;

        if (status === 'completed') {
          clearInterval(intervalId);
          setLoadingStep(steps.length - 1);
          setLoadingText(steps[steps.length - 1]);
          
          setTimeout(() => {
            setReportData(response.data);
            setScreen('dashboard');
          }, 800);
        } else if (status === 'failed') {
          clearInterval(intervalId);
          setError(response.data.error_message || 'The competitive collection task failed.');
          setScreen('landing');
        }
      } catch (err) {
        console.error('Error polling report status:', err);
        // Do not crash instantly, retry polling
      }
    }, 2500);
  };

  const loadSavedReport = async (savedId) => {
    setError(null);
    setScreen('loading');
    setLoadingStep(4);
    setLoadingText('Retrieving historical intelligence report...');
    
    try {
      const response = await axios.get(`${BACKEND_URL}/api/report/${savedId}`);
      if (response.data.status === 'completed') {
        setReportId(savedId);
        setReportData(response.data);
        setPrimaryCompany(response.data.primary_company);
        setCompetitors(response.data.competitors);
        setScreen('dashboard');
      } else {
        setError('Report is still processing or has failed.');
        setScreen('landing');
      }
    } catch (err) {
      console.error('Error loading report:', err);
      setError('Report not found or server is unreachable.');
      setScreen('landing');
    }
  };

  const triggerPPTDownload = () => {
    if (!reportId) return;
    window.open(`${BACKEND_URL}/api/download-ppt/${reportId}`);
  };

  const resetAnalysis = () => {
    setReportId(null);
    setReportData(null);
    setPrimaryCompany('');
    setCompetitors(['', '']);
    setScreen('landing');
  };

  return (
    <AppContext.Provider
      value={{
        screen,
        setScreen,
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
        loadingStep,
        loadingText,
        error,
        setError,
        reportId,
        reportData,
        startAnalysis,
        loadSavedReport,
        triggerPPTDownload,
        resetAnalysis
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
