import React from 'react';
import { TestCard } from '../../components/TestCard';
import { motion } from 'framer-motion';
export function TestsPage() {
  const tests = [{
    title: 'Full Length Mock Test 1',
    duration: 210,
    questions: 200,
    attempts: 0
  }, {
    title: 'Biology Unit 1: Cell Structure',
    duration: 45,
    questions: 50,
    attempts: 2,
    bestScore: 85
  }, {
    title: 'Chemistry Unit 3: Atomic Structure',
    duration: 45,
    questions: 50,
    attempts: 1,
    bestScore: 72
  }, {
    title: 'Physics Half Syllabus Test',
    duration: 120,
    questions: 100,
    attempts: 0
  }, {
    title: 'English Grammar & Vocab',
    duration: 30,
    questions: 40,
    attempts: 3,
    bestScore: 90
  }, {
    title: 'Full Length Mock Test 2',
    duration: 210,
    questions: 200,
    attempts: 0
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
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Mock Tests</h1>
        <p className="text-gray-500">
          Simulate the real exam experience with timed tests.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tests.map((test, idx) => <motion.div key={idx} initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: idx * 0.1
      }}>
            <TestCard {...test} onStart={() => console.log(`Starting ${test.title}`)} />
          </motion.div>)}
      </div>
    </motion.div>;
}