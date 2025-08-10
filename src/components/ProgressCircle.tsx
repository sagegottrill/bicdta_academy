import React from 'react';
import { Progress } from '@/components/ui/progress';

interface ProgressCircleProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
}

const ProgressCircle: React.FC<ProgressCircleProps> = ({ progress, size = 64, strokeWidth = 8 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress / 100);

  return (
    <svg width={size} height={size} className="block">
        <circle
        cx={size / 2}
        cy={size / 2}
          r={radius}
          stroke="#F3E6D1"
        strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
        cx={size / 2}
        cy={size / 2}
          r={radius}
        stroke="#4C7A4A"
        strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
        strokeDashoffset={offset}
          strokeLinecap="round"
      />
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        fontSize={size / 3}
        fill="#4C7A4A"
        dominantBaseline="middle"
        className="font-bold"
      >
        {progress}%
      </text>
      </svg>
  );
};

export default ProgressCircle;