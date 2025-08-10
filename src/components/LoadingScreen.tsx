import React, { useState, useEffect } from 'react';

const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simple progress simulation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + Math.random() * 8;
      });
    }, 200);

    return () => {
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Simple Logo */}
        <div className="text-7xl font-black text-white mb-12 tracking-wider">
          BICTDA ACADEMY
        </div>

        {/* Simple Progress Bar */}
        <div className="w-80 h-3 bg-white/20 rounded-full overflow-hidden mx-auto mb-12">
          <div 
            className="h-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Simple Loading Text */}
        <div className="text-white/90 text-xl font-medium">
          Loading... {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
