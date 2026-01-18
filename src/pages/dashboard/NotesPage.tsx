import React from 'react';
import { SubjectCard } from '../../components/SubjectCard';
import { motion } from 'framer-motion';
export function NotesPage() {
  const subjects = [{
    name: 'Biology',
    chapters: 12,
    progress: 45
  }, {
    name: 'Chemistry',
    chapters: 10,
    progress: 30
  }, {
    name: 'Physics',
    chapters: 8,
    progress: 15
  }, {
    name: 'English',
    chapters: 6,
    progress: 60
  }, {
    name: 'Logical Reasoning',
    chapters: 4,
    progress: 0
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
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Study Notes</h1>
        <p className="text-gray-500">
          Access comprehensive notes for all MDCAT subjects.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject, idx) => <motion.div key={idx} initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: idx * 0.1
      }}>
            <SubjectCard subject={subject.name} chapterCount={subject.chapters} progress={subject.progress} onClick={() => console.log(`Clicked ${subject.name}`)} />
          </motion.div>)}
      </div>
    </motion.div>;
}