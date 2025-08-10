import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Trophy, Star, Shield, BookOpen, Users, Zap } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

const achievementTranslations = {
  en: {
    'first-login': 'First Login',
    'lessons-complete': (count: number) => `${count} Lessons Complete`,
    'safety-hero': 'Internet Safety Hero',
    'digital-basics': 'Digital Basics Master',
    'community': 'Community Helper',
    'streak': (count: number) => `${count} Day Streak`,
  },
  ha: {
    'first-login': 'Shiga na Farko',
    'lessons-complete': (count: number) => `${count} Darussa An Kammala`,
    'safety-hero': 'Jarumin Tsaro na Intanet',
    'digital-basics': 'Kwararren Fasaha',
    'community': 'Mai Taimakon Al’umma',
    'streak': (count: number) => `${count} Kwana a Jere`,
  },
  kr: {
    'first-login': 'Shiga Farko',
    'lessons-complete': (count: number) => `${count} Kǝrǝm Dǝgǝ`,
    'safety-hero': 'Jarumin Tsaro Internet',
    'digital-basics': 'Malam Fasaha',
    'community': 'Mai Taimako Al’umma',
    'streak': (count: number) => `${count} Rána a Jere`,
  }
};

interface AchievementBadgeProps {
  type: 'first-login' | 'lessons-complete' | 'safety-hero' | 'digital-basics' | 'community' | 'streak';
  earned?: boolean;
  count?: number;
}

const AchievementBadge: React.FC<AchievementBadgeProps> = ({ type, earned = false, count = 5 }) => {
  const { language } = useAppContext();
  const t = achievementTranslations[language];
  const achievements = {
    'first-login': {
      icon: Trophy,
      label: t['first-login'],
      emoji: '🥇',
      color: 'bg-gradient-to-r from-hausa-yellow to-yellow-400 text-mosque-green'
    },
    'lessons-complete': {
      icon: Star,
      label: t['lessons-complete'](count),
      emoji: '🌟',
      color: 'bg-gradient-to-r from-sky-blue to-blue-400 text-mosque-green'
    },
    'safety-hero': {
      icon: Shield,
      label: t['safety-hero'],
      emoji: '💻',
      color: 'bg-gradient-to-r from-mosque-green to-green-500 text-white'
    },
    'digital-basics': {
      icon: BookOpen,
      label: t['digital-basics'],
      emoji: '📚',
      color: 'bg-gradient-to-r from-terracotta to-orange-500 text-white'
    },
    'community': {
      icon: Users,
      label: t['community'],
      emoji: '👥',
      color: 'bg-gradient-to-r from-palm-olive to-green-400 text-white'
    },
    'streak': {
      icon: Zap,
      label: t['streak'](count),
      emoji: '⚡',
      color: 'bg-gradient-to-r from-hausa-yellow to-amber-400 text-mosque-green'
    }
  };

  const achievement = achievements[type];
  const Icon = achievement.icon;

  return (
    <Badge 
      className={`${achievement.color} ${earned ? 'opacity-100 hover:scale-105' : 'opacity-50'} transition-all duration-200 px-3 py-1 text-sm font-medium cursor-pointer`}
    >
      <span className="mr-1">{achievement.emoji}</span>
      <Icon className="w-3 h-3 mr-1" />
      {achievement.label}
    </Badge>
  );
};

export default AchievementBadge;