import React from 'react';

// Playful lion mascot SVG, using only palette colors
const palette = {
  yellow: '#FDE68A', // bg-yellow-200
  orange: '#F59E42', // accent orange
  light: '#FCD34D', // bg-yellow-300
  white: '#fff',
  black: '#222',
  plant: '#A7F3D0', // bg-plant-pale
  plantDark: '#065F46', // text-plant-dark
};

export type MascotMood = 'happy' | 'celebrate' | 'encourage' | 'neutral';

export const Mascot: React.FC<{ mood?: MascotMood; message?: string }> = ({ mood = 'happy', message }) => {
  // Mood-based face
  let mouth;
  if (mood === 'celebrate') {
    mouth = <path d="M50 90 Q60 110 70 90" stroke={palette.orange} strokeWidth={3} fill="none"/>;
  } else if (mood === 'encourage') {
    mouth = <ellipse cx="60" cy="90" rx="7" ry="2" fill={palette.orange}/>;
  } else if (mood === 'neutral') {
    mouth = <rect x="53" y="87" width="14" height="3" rx="1.5" fill={palette.orange}/>;
  } else {
    mouth = <path d="M50 90 Q60 100 70 90" stroke={palette.orange} strokeWidth={3} fill="none"/>;
  }
  return (
    <div className="flex flex-col items-center">
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="55" fill={palette.yellow} stroke={palette.orange} strokeWidth="6"/>
        <ellipse cx="60" cy="80" rx="32" ry="18" fill={palette.light}/>
        <ellipse cx="45" cy="55" rx="7" ry="10" fill={palette.white}/>
        <ellipse cx="75" cy="55" rx="7" ry="10" fill={palette.white}/>
        <ellipse cx="45" cy="58" rx="3" ry="4" fill={palette.black}/>
        <ellipse cx="75" cy="58" rx="3" ry="4" fill={palette.black}/>
        <ellipse cx="60" cy="75" rx="7" ry="4" fill={palette.white}/>
        <ellipse cx="60" cy="77" rx="4" ry="2" fill={palette.orange}/>
        {mouth}
        <ellipse cx="35" cy="45" rx="4" ry="2" fill={palette.orange}/>
        <ellipse cx="85" cy="45" rx="4" ry="2" fill={palette.orange}/>
        <ellipse cx="60" cy="30" rx="10" ry="6" fill={palette.white}/>
        <ellipse cx="60" cy="32" rx="6" ry="3" fill={palette.orange}/>
      </svg>
      {message && (
        <div className="mt-2 px-4 py-2 rounded-2xl bg-plant-pale text-plant-dark font-bold shadow text-center animate-bounce-slow max-w-xs">
          {message}
        </div>
      )}
    </div>
  );
};

export default Mascot; 