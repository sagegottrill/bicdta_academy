import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import ProgressCircle from './ProgressCircle';
import { BookOpen, Shield, Award, Monitor, Smartphone, Globe } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

const cardTranslations = {
  en: { start: 'Start Learning' },
  ha: { start: 'Fara Koyo' },
  kr: { start: 'Dǝgǝ Kǝrǝm' },
};

interface CourseCardProps {
  color: string;
  title: string;
  description: string;
  progress: number;
  onStart: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ color, title, description, progress, onStart }) => {
  const { language } = useAppContext();
  const t = cardTranslations[language];
  return (
    <div className={`rounded-xl shadow-lg p-6 w-80 bg-${color} flex flex-col items-center`}>
      <div className="text-2xl font-bold mb-2">{title}</div>
      <div className="mb-4 text-sm text-sand font-nunito">{description}</div>
      {/* Progress Ring */}
      <div className="mb-4">
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="28" stroke="#F3E6D1" strokeWidth="8" fill="none" />
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="#4C7A4A"
            strokeWidth="8"
            fill="none"
            strokeDasharray={2 * Math.PI * 28}
            strokeDashoffset={2 * Math.PI * 28 * (1 - progress / 100)}
            strokeLinecap="round"
          />
          <text x="32" y="38" textAnchor="middle" fontSize="18" fill="#4C7A4A">{progress}%</text>
        </svg>
                  </div>
      <button
        className="mt-2 px-4 py-2 rounded-xl bg-mosque text-white font-bold text-lg hover:bg-palm transition"
        onClick={onStart}
      >
        {t.start}
      </button>
                </div>
  );
};

export default CourseCard;