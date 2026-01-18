import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { SubjectCard } from '../../components/SubjectCard';
import { Clock, AlertCircle, Play } from 'lucide-react';
import { motion } from 'framer-motion';
export function MCQsPage() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const subjects = [{
    name: 'Biology',
    chapters: 12
  }, {
    name: 'Chemistry',
    chapters: 10
  }, {
    name: 'Physics',
    chapters: 8
  }, {
    name: 'English',
    chapters: 6
  }, {
    name: 'Logical Reasoning',
    chapters: 4
  }];
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.5
  }}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Practice MCQs</h1>
        <p className="text-gray-500">
          Select a subject to start practicing questions.
        </p>
      </div>

      {!selectedSubject ? <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, idx) => <motion.div key={idx} initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: idx * 0.1
      }}>
              <SubjectCard subject={subject.name} chapterCount={subject.chapters} onClick={() => setSelectedSubject(subject.name)} />
            </motion.div>)}
        </div> : <div className="space-y-6">
          <button onClick={() => setSelectedSubject(null)} className="text-sm text-gray-500 hover:text-primary mb-4">
            ← Back to Subjects
          </button>

          <Card className="p-8 max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <Play className="h-8 w-8 ml-1" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Start {selectedSubject} Practice
            </h2>
            <p className="text-gray-500 mb-8">
              Customize your practice session. Choose difficulty and number of
              questions.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8 text-left">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Difficulty
                </label>
                <select className="w-full p-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20">
                  <option>All Levels</option>
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Questions
                </label>
                <select className="w-full p-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20">
                  <option>10 Questions</option>
                  <option>20 Questions</option>
                  <option>50 Questions</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-gray-500 mb-8">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Timed Mode</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                <span>Instant Feedback</span>
              </div>
            </div>

            <Button size="lg" className="w-full sm:w-auto min-w-[200px]">
              Start Practice
            </Button>
          </Card>
        </div>}
    </motion.div>;
}