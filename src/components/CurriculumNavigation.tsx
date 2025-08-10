import React from 'react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';
import { Home, BookOpen, ClipboardCheck, MessageSquare, Play, Settings, Users } from 'lucide-react';

const navTranslations = {
    en: {
      subjects: 'Subjects',
      assessments: 'Assessments',
      multimedia: 'Multimedia',
      games: 'Games',
    },
    ha: {
      subjects: 'Sassan Koyo',
      assessments: 'Gwaje-gwaje',
      multimedia: 'Abun Jarida',
      games: 'Wasan',
    },
    kr: {
      subjects: 'Kǝrǝm',
      assessments: 'Fǝrǝm',
      multimedia: 'Kǝrǝm Jarida',
      games: 'Wasan',
    }
  };

const CurriculumNavigation: React.FC<{ currentView: string; setCurrentView: (view: string) => void }> = ({ currentView, setCurrentView }) => {
  const { language } = useAppContext();
  const t = navTranslations[language];
  const navigationItems = [
    { id: 'subjects', label: t.subjects, emoji: '📚', color: 'from-blue-500 to-purple-600' },
    { id: 'assessments', label: t.assessments, emoji: '📝', color: 'from-green-500 to-emerald-600' },
    { id: 'multimedia', label: t.multimedia, emoji: '🎵', color: 'from-orange-500 to-red-600' },
    { id: 'games', label: t.games, emoji: '🎮', color: 'from-purple-500 to-pink-600' },
  ];

  return (
    <div className="flex flex-row items-center justify-center gap-4 w-full">
      {navigationItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setCurrentView(item.id)}
          className={`group relative px-4 py-2 rounded-2xl font-bold text-base shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white/30 min-w-[120px] ${
            currentView === item.id 
              ? 'bg-gradient-to-r ' + item.color + ' text-white border-2 border-white/50 shadow-xl scale-105' 
              : 'bg-white/90 text-plant-dark border-2 border-white/50 hover:bg-white hover:border-white/80 backdrop-blur-sm'
          }`}
        >
          {/* Background Pattern for Active State */}
          {currentView === item.id && (
            <div className="absolute inset-0 bg-white/10 rounded-2xl"></div>
          )}
          
          <div className="relative z-10 flex flex-col items-center gap-1">
            <span className="text-xl group-hover:scale-110 transition-transform duration-200">
              {item.emoji}
            </span>
            <span className="font-bold text-sm leading-tight">{item.label}</span>
          </div>

          {/* Active Indicator */}
          {currentView === item.id && (
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-white rounded-full"></div>
          )}
        </button>
      ))}
    </div>
  );
};

export default CurriculumNavigation;