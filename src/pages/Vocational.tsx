import React, { useState } from 'react';
import VocationalSkillsSubject from '../components/VocationalSkillsSubject';
import { AppProvider, useAppContext } from '@/contexts/AppContext';
import { useNavigate } from 'react-router-dom';

// Custom AppLayout for Vocational Skills page with new premium design
const VocationalAppLayout = ({ children }) => {
  const { language, setLanguage } = useAppContext();
  const layoutTranslations = {
    en: { english: 'English', hausa: 'Hausa', kanuri: 'Kanuri', lms: 'BICTDA ACADEMY' },
    ha: { english: 'Turanci', hausa: 'Hausa', kanuri: 'Kanuri', lms: 'BICTDA ACADEMY' },
    kr: { english: 'Inglishi', hausa: 'Hausanci', kanuri: 'Kanuri', lms: 'BICTDA ACADEMY' },
  };
  const t = layoutTranslations[language];
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 font-poppins flex flex-col">
      {/* Premium Top Nav Bar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md shadow-sm border-b border-green-100">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img src="/logo.png" alt="BICTDA ACADEMY Logo" className="h-12 w-12 rounded-2xl shadow-lg" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <span className="text-2xl font-black tracking-tight text-gray-900">{t.lms}</span>
            <div className="text-xs text-gray-500 font-medium">Learning Management System</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 ${
              language === 'en' 
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/25' 
                : 'bg-white/60 text-gray-600 hover:bg-white/80 hover:text-gray-800 border border-gray-200'
            }`}
            onClick={() => setLanguage('en')}
          >
            {t.english}
          </button>
          <button
            className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 ${
              language === 'ha' 
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/25' 
                : 'bg-white/60 text-gray-600 hover:bg-white/80 hover:text-gray-800 border border-gray-200'
            }`}
            onClick={() => setLanguage('ha')}
          >
            {t.hausa}
          </button>
          <button
            className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 ${
              language === 'kr' 
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/25' 
                : 'bg-white/60 text-gray-600 hover:bg-white/80 hover:text-gray-800 border border-gray-200'
            }`}
            onClick={() => setLanguage('kr')}
          >
            {t.kanuri}
          </button>
        </div>
      </nav>
      {/* Main Content */}
      <main className="flex-1 p-6 w-full">
        {children}
      </main>
    </div>
  );
};

export default function Vocational() {
  const navigate = useNavigate();
  return (
    <AppProvider>
      <VocationalAppLayout>
        <div className="w-full">
          <button
            onClick={() => navigate('/')}
            className="mb-8 px-6 py-3 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30 transition-all duration-200 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Subjects
          </button>
        <VocationalSkillsSubject />
        </div>
      </VocationalAppLayout>
    </AppProvider>
  );
} 