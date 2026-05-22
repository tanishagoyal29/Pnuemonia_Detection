import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import UploadView from './components/UploadView';
import ReportView from './components/ReportView';
import Modal from './components/Modal';

function App() {
  const [currentView, setView] = useState('home');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('pv-theme') || 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    localStorage.setItem('pv-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleAnalysisComplete = (result) => {
    setAnalysisResult(result);
    setView('report');
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setView('upload');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-surface transition-colors duration-200">
      <Navbar 
        currentView={currentView} 
        setView={setView} 
        theme={theme}
        toggleTheme={toggleTheme}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        openModal={setActiveModal}
      />
      
      <main className="flex-grow flex flex-col">
        {currentView === 'home' && (
          <HomeView setView={setView} />
        )}
        
        {currentView === 'upload' && (
          <UploadView onAnalysisComplete={handleAnalysisComplete} />
        )}
        
        {currentView === 'report' && (
          analysisResult ? (
            <ReportView analysisResult={analysisResult} onReset={handleReset} currentUser={currentUser} />
          ) : (
            <UploadView onAnalysisComplete={handleAnalysisComplete} />
          )
        )}
      </main>

      <Footer openModal={setActiveModal} />

      {activeModal && (
        <Modal 
          type={activeModal} 
          onClose={() => setActiveModal(null)} 
          onLoginSuccess={setCurrentUser}
        />
      )}
    </div>
  );
}

export default App;

