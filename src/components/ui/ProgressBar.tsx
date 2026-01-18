import React from 'react';
interface ProgressBarProps {
  progress: number;
  color?: string;
  height?: number;
  showLabel?: boolean;
  className?: string;
}
export function ProgressBar({
  progress,
  color = 'bg-primary',
  height = 8,
  showLabel = false,
  className = ''
}: ProgressBarProps) {
  // Ensure progress is between 0 and 100
  const clampedProgress = Math.min(Math.max(progress, 0), 100);
  return <div className={`w-full ${className}`}>
      {showLabel && <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-medium text-gray-700">
            {Math.round(clampedProgress)}%
          </span>
        </div>}
      <div className="w-full bg-gray-100 rounded-full overflow-hidden" style={{
      height: `${height}px`
    }}>
        <div className={`h-full rounded-full transition-all duration-500 ease-out ${color}`} style={{
        width: `${clampedProgress}%`
      }} />
      </div>
    </div>;
}