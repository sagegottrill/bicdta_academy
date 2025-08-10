import React from 'react';
import CurriculumNavigation from '@/components/CurriculumNavigation';
import { useAppContext } from '@/contexts/AppContext';

const layoutTranslations = {
  en: {
    logout: 'Logout',
    english: 'English',
    hausa: 'Hausa',
    kanuri: 'Kanuri',
    lms: 'BICTDA ACADEMY',
  },
  ha: {
    logout: 'Fita',
    english: 'Turanci',
    hausa: 'Hausa',
    kanuri: 'Kanuri',
    lms: 'BICTDA ACADEMY',
  },
  kr: {
    logout: 'Fǝrǝm sǝ',
    english: 'Inglishi',
    hausa: 'Hausanci',
    kanuri: 'Kanuri',
    lms: 'BICTDA ACADEMY',
  }
};

const AppLayout = ({ children, currentView, setCurrentView }) => {
  const { language, setLanguage } = useAppContext();
  const t = layoutTranslations[language];
  return (
    <div className="min-h-screen bg-gradient-to-br from-plant-pale via-blue-50 to-indigo-100 font-poppins flex flex-col w-full">
      {/* Premium Top Nav Bar */}
      <nav className="relative overflow-hidden bg-gradient-to-r from-plant-medium via-plant-deep to-plant-dark shadow-2xl border-b-4 border-plant-light/30">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/5"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="relative z-10 flex items-center justify-between px-8 py-4">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src="/logo.png" alt="BICTDA ACADEMY Logo" className="h-10 w-10 rounded-2xl shadow-lg border-2 border-white/30" />
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-wide text-white drop-shadow-lg">{t.lms}</span>
            </div>
          </div>

          {/* Centered Navigation */}
          <div className="flex-1 flex justify-center px-4">
            <CurriculumNavigation currentView={currentView} setCurrentView={setCurrentView} />
          </div>

          {/* Language Toggle */}
          <div className="flex items-center gap-2">
            <button
              className={`px-3 py-1.5 rounded-xl font-bold text-sm shadow-md transition-all duration-300 transform hover:scale-105 ${
                language === 'en' 
                  ? 'bg-white text-plant-dark border-2 border-white' 
                  : 'bg-white/20 text-white border-2 border-white/30 hover:bg-white/30'
              }`}
              onClick={() => setLanguage('en')}
            >
              {t.english}
            </button>
            <button
              className={`px-3 py-1.5 rounded-xl font-bold text-sm shadow-md transition-all duration-300 transform hover:scale-105 ${
                language === 'ha' 
                  ? 'bg-white text-plant-dark border-2 border-white' 
                  : 'bg-white/20 text-white border-2 border-white/30 hover:bg-white/30'
              }`}
              onClick={() => setLanguage('ha')}
            >
              {t.hausa}
            </button>
            <button
              className={`px-3 py-1.5 rounded-xl font-bold text-sm shadow-md transition-all duration-300 transform hover:scale-105 ${
                language === 'kr' 
                  ? 'bg-white text-plant-dark border-2 border-white' 
                  : 'bg-white/20 text-white border-2 border-white/30 hover:bg-white/30'
              }`}
              onClick={() => setLanguage('kr')}
            >
              {t.kanuri}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content with Premium Styling */}
      <main className="flex-1 flex flex-col w-full">
        <div className="w-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AppLayout;