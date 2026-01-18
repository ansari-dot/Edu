import React from 'react';
import { Card } from './ui/Card';
import { Book, ChevronRight, Beaker, Calculator, Brain, Stethoscope } from 'lucide-react';
interface SubjectCardProps {
  subject: string;
  chapterCount: number;
  progress?: number;
  color?: string;
  onClick?: () => void;
}
export function SubjectCard({
  subject,
  chapterCount,
  progress = 0,
  color = 'bg-primary',
  onClick
}: SubjectCardProps) {
  const getIcon = (subjectName: string) => {
    switch (subjectName.toLowerCase()) {
      case 'biology':
        return <Stethoscope className="h-6 w-6 text-white" />;
      case 'chemistry':
        return <Beaker className="h-6 w-6 text-white" />;
      case 'physics':
        return <Calculator className="h-6 w-6 text-white" />;
      case 'english':
        return <Book className="h-6 w-6 text-white" />;
      case 'logical reasoning':
        return <Brain className="h-6 w-6 text-white" />;
      default:
        return <Book className="h-6 w-6 text-white" />;
    }
  };
  const getColorClass = (subjectName: string) => {
    switch (subjectName.toLowerCase()) {
      case 'biology':
        return 'bg-emerald-500';
      case 'chemistry':
        return 'bg-blue-500';
      case 'physics':
        return 'bg-purple-500';
      case 'english':
        return 'bg-orange-500';
      case 'logical reasoning':
        return 'bg-pink-500';
      default:
        return 'bg-primary';
    }
  };
  const bgClass = getColorClass(subject);
  return <Card hover className="cursor-pointer group relative overflow-hidden" onClick={onClick}>
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${bgClass} shadow-lg shadow-${bgClass}/20`}>
          {getIcon(subject)}
        </div>
        <div className="bg-gray-50 px-3 py-1 rounded-full text-xs font-medium text-gray-600">
          {chapterCount} Chapters
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
        {subject}
      </h3>
      <p className="text-sm text-gray-500 mb-4">Comprehensive notes & MCQs</p>

      {progress > 0 && <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div className={`h-full ${bgClass} rounded-full transition-all duration-500`} style={{
          width: `${progress}%`
        }} />
          </div>
        </div>}

      <div className="absolute bottom-4 right-4 opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        <div className="bg-gray-100 p-2 rounded-full text-gray-600">
          <ChevronRight className="h-4 w-4" />
        </div>
      </div>
    </Card>;
}