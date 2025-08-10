import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Globe, Leaf, Music } from 'lucide-react';

interface LanguageToggleProps {
  current: string;
  onChange: (lang: string) => void;
}

  const languages = [
  { code: 'en', label: '🇬🇧' },
  { code: 'ha', label: 'Hausa' },
  { code: 'kr', label: 'Kanuri' },
];

const LanguageToggle: React.FC<LanguageToggleProps> = ({ current, onChange }) => (
  <div className="flex gap-2">
    {languages.map(lang => (
      <button
            key={lang.code}
        className={`px-2 py-1 rounded-xl font-semibold transition text-mosque bg-sky ${current === lang.code ? 'ring-2 ring-mosque' : ''}`}
        onClick={() => onChange(lang.code)}
      >
        {lang.label}
      </button>
    ))}
    </div>
  );

export default LanguageToggle;