import React from 'react';

export default function Navbar({ currentView, setView, theme, toggleTheme, currentUser, setCurrentUser, openModal }) {
  return (
    <header className="bg-surface-container-lowest border-b border-outline-variant w-full sticky top-0 z-50 transition-colors duration-200 print:hidden">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto h-16">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setView('home')} 
            className="font-headline-sm text-headline-sm font-bold text-primary hover:opacity-80 transition-opacity focus:outline-none cursor-pointer"
          >
            PneumoVision AI
          </button>
          <nav className="hidden md:flex items-center gap-6 ml-8 h-full">
            <button 
              onClick={() => setView('home')} 
              className={`font-label-md text-label-md transition-colors duration-200 cursor-pointer ${currentView === 'home' ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary'}`}
            >
              Platform
            </button>
            <button 
              onClick={() => openModal('documentation')}
              className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-label-md text-label-md cursor-pointer focus:outline-none"
            >
              Documentation
            </button>
            <button 
              onClick={() => openModal('safety')}
              className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-label-md text-label-md cursor-pointer focus:outline-none"
            >
              Clinical Safety
            </button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="text-on-surface-variant hover:text-primary transition-colors duration-200 p-2 rounded-full flex items-center justify-center bg-surface-container-low focus:outline-none cursor-pointer"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <span className="material-symbols-outlined text-[20px]">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          
          {currentUser ? (
            <div className="hidden md:flex items-center gap-3 bg-surface-container-low border border-outline-variant px-3 py-1.5 rounded-full transition-all">
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="w-6 h-6 rounded-full object-cover border border-primary/30"
              />
              <div className="flex flex-col items-start leading-none">
                <span className="font-label-sm text-[11px] text-on-surface font-semibold">{currentUser.name}</span>
                <span className="text-[9px] text-on-surface-variant font-mono">{currentUser.role}</span>
              </div>
              <button 
                onClick={() => setCurrentUser(null)}
                className="text-on-surface-variant hover:text-error transition-colors ml-1 p-0.5 rounded-full focus:outline-none cursor-pointer flex items-center justify-center"
                title="Sign Out"
              >
                <span className="material-symbols-outlined text-[16px]">logout</span>
              </button>
            </div>
          ) : (
            <button 
              onClick={() => openModal('login')}
              className="hidden md:block font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200 focus:outline-none cursor-pointer"
            >
              Log In
            </button>
          )}

          <button 
            onClick={() => setView('upload')} 
            className="bg-primary text-on-primary px-4 py-2 rounded-DEFAULT font-label-md text-label-md hover:bg-opacity-90 transition-all shadow-[0_0_10px_rgba(133,210,231,0.2)] focus:outline-none cursor-pointer"
          >
            Upload Scan
          </button>
        </div>
      </div>
    </header>
  );
}
