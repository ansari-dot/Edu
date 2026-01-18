import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Clock, HelpCircle, Trophy, PlayCircle } from 'lucide-react';
interface TestCardProps {
  title: string;
  duration: number; // in minutes
  questions: number;
  attempts?: number;
  bestScore?: number;
  onStart: () => void;
}
export function TestCard({
  title,
  duration,
  questions,
  attempts = 0,
  bestScore,
  onStart
}: TestCardProps) {
  return <Card className="flex flex-col h-full">
      <div className="flex-1">
        <div className="flex items-start justify-between mb-4">
          <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
            Mock Test
          </div>
          {bestScore !== undefined && <div className="flex items-center gap-1 text-amber-500 font-medium text-sm">
              <Trophy className="h-4 w-4" />
              <span>Best: {bestScore}%</span>
            </div>}
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {title}
        </h3>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{duration} mins</span>
          </div>
          <div className="flex items-center gap-1.5">
            <HelpCircle className="h-4 w-4" />
            <span>{questions} MCQs</span>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">
            {attempts} {attempts === 1 ? 'attempt' : 'attempts'} so far
          </span>
        </div>
        <Button className="w-full" onClick={onStart} rightIcon={<PlayCircle className="h-4 w-4" />}>
          Start Test
        </Button>
      </div>
    </Card>;
}