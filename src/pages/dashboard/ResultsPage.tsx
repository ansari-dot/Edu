import React from 'react';
import { Card } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Trophy, TrendingUp, Clock, Target } from 'lucide-react';
import { motion } from 'framer-motion';
export function ResultsPage() {
  const history = [{
    test: 'Biology Unit 1',
    date: 'Oct 24, 2023',
    score: 85,
    total: 100,
    time: '42m'
  }, {
    test: 'Chemistry Practice',
    date: 'Oct 22, 2023',
    score: 15,
    total: 20,
    time: '15m'
  }, {
    test: 'Physics Mock',
    date: 'Oct 20, 2023',
    score: 72,
    total: 100,
    time: '1h 50m'
  }];
  const subjects = [{
    name: 'Biology',
    score: 82,
    color: 'bg-emerald-500'
  }, {
    name: 'Chemistry',
    score: 65,
    color: 'bg-blue-500'
  }, {
    name: 'Physics',
    score: 55,
    color: 'bg-purple-500'
  }, {
    name: 'English',
    score: 90,
    color: 'bg-orange-500'
  }];
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.5
  }} className="space-y-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Performance Analytics
        </h1>
        <p className="text-gray-500">
          Track your progress and identify areas for improvement.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
              <Trophy className="h-5 w-5" />
            </div>
            <span className="text-sm text-gray-500">Average Score</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">78%</p>
          <p className="text-xs text-green-600 mt-1">↑ 5% from last week</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Target className="h-5 w-5" />
            </div>
            <span className="text-sm text-gray-500">Accuracy</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">82%</p>
          <p className="text-xs text-gray-500 mt-1">Based on 850 questions</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
              <TrendingUp className="h-5 w-5" />
            </div>
            <span className="text-sm text-gray-500">Tests Taken</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">12</p>
          <p className="text-xs text-gray-500 mt-1">Total completed</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
              <Clock className="h-5 w-5" />
            </div>
            <span className="text-sm text-gray-500">Avg Time/MCQ</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">45s</p>
          <p className="text-xs text-green-600 mt-1">↓ 5s faster than avg</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Subject Performance */}
        <Card className="lg:col-span-1 p-6">
          <h3 className="font-bold text-gray-900 mb-6">Subject Performance</h3>
          <div className="space-y-6">
            {subjects.map((subject, idx) => <div key={idx}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">
                    {subject.name}
                  </span>
                  <span className="text-gray-500">{subject.score}%</span>
                </div>
                <ProgressBar progress={subject.score} color={subject.color} height={6} />
              </div>)}
          </div>
        </Card>

        {/* Recent Test History */}
        <Card className="lg:col-span-2 p-0 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">Recent Test History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 font-medium">
                <tr>
                  <th className="px-6 py-3">Test Name</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Score</th>
                  <th className="px-6 py-3">Time</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {history.map((item, idx) => <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {item.test}
                    </td>
                    <td className="px-6 py-4 text-gray-500">{item.date}</td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-gray-900">
                        {item.score}
                      </span>
                      <span className="text-gray-400">/{item.total}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{item.time}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.score / item.total >= 0.7 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {item.score / item.total >= 0.7 ? 'Passed' : 'Needs Work'}
                      </span>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </motion.div>;
}