import React from 'react';
import { Card } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { BookOpen, CheckSquare, Trophy, Clock, ArrowUpRight, TrendingUp, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
export function DashboardHome() {
  const stats = [{
    label: 'Notes Read',
    value: '24',
    total: '150',
    icon: BookOpen,
    color: 'text-blue-600',
    bg: 'bg-gradient-to-br from-blue-50 to-blue-100',
    iconBg: 'from-blue-500 to-blue-600'
  }, {
    label: 'MCQs Solved',
    value: '850',
    total: '5000+',
    icon: CheckSquare,
    color: 'text-emerald-600',
    bg: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
    iconBg: 'from-emerald-500 to-emerald-600'
  }, {
    label: 'Tests Taken',
    value: '12',
    total: '50',
    icon: Trophy,
    color: 'text-purple-600',
    bg: 'bg-gradient-to-br from-purple-50 to-purple-100',
    iconBg: 'from-purple-500 to-purple-600'
  }, {
    label: 'Study Hours',
    value: '45h',
    total: 'Target: 100h',
    icon: Clock,
    color: 'text-orange-600',
    bg: 'bg-gradient-to-br from-orange-50 to-orange-100',
    iconBg: 'from-orange-500 to-orange-600'
  }];
  const recentActivity = [{
    type: 'test',
    title: 'Biology Chapter 4 Test',
    score: '85%',
    date: '2 hours ago',
    status: 'Passed'
  }, {
    type: 'note',
    title: 'Physics: Thermodynamics',
    progress: '100%',
    date: 'Yesterday',
    status: 'Completed'
  }, {
    type: 'mcq',
    title: 'Chemistry Practice',
    score: '15/20',
    date: 'Yesterday',
    status: 'Good'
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
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, John! 👋
          </h1>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-gradient-to-r from-orange-50 to-red-50 px-3 py-1.5 rounded-full border border-orange-200/50">
              <Flame className="h-4 w-4 text-orange-500" />
              <span className="text-sm font-bold text-orange-700">
                5-day streak
              </span>
            </div>
            <span className="text-gray-500 text-sm">Keep it up!</span>
          </div>
        </div>
        <div className="w-full sm:w-auto">
          <p className="text-sm font-medium text-gray-600 mb-2">
            Overall Progress
          </p>
          <div className="w-full sm:w-56">
            <ProgressBar progress={35} height={8} showLabel />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => <motion.div key={idx} initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: idx * 0.1
      }}>
            <Card className={`p-6 ${stat.bg} border-none shadow-lg hover:shadow-xl transition-all duration-500`}>
              <div className="flex items-start justify-between mb-4">
                <div className={`bg-gradient-to-br ${stat.iconBg} p-3 rounded-2xl text-white shadow-lg`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold text-gray-500 bg-white/80 px-3 py-1.5 rounded-full backdrop-blur-sm">
                  {stat.total}
                </span>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">
                {stat.value}
              </h3>
              <p className="text-sm font-medium text-gray-600">{stat.label}</p>
            </Card>
          </motion.div>)}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <button className="text-sm text-primary font-semibold hover:underline flex items-center gap-1">
              View All <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, idx) => <motion.div key={idx} initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: idx * 0.1
          }}>
                <Card className="p-5 flex items-center justify-between hover:bg-gradient-to-r hover:from-gray-50 hover:to-white transition-all duration-300 cursor-pointer border-l-4 border-l-transparent hover:border-l-primary">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${activity.type === 'test' ? 'bg-gradient-to-br from-purple-50 to-purple-100 text-purple-600' : activity.type === 'note' ? 'bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600' : 'bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-600'}`}>
                      {activity.type === 'test' ? <Trophy className="h-5 w-5" /> : activity.type === 'note' ? <BookOpen className="h-5 w-5" /> : <CheckSquare className="h-5 w-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">
                        {activity.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {activity.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-lg text-gray-900">
                      {activity.score || activity.progress}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${activity.status === 'Passed' || activity.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {activity.status}
                    </span>
                  </div>
                </Card>
              </motion.div>)}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Quick Actions</h2>
          <Card className="p-0 overflow-hidden shadow-xl">
            <div className="p-8 bg-gradient-to-br from-primary via-emerald-600 to-teal-600 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
              <div className="relative z-10">
                <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl w-fit mb-3">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-xl mb-2">Daily Challenge</h3>
                <p className="text-emerald-50 text-sm mb-5 leading-relaxed">
                  Complete today's 20 MCQs to maintain your streak!
                </p>
                <button className="w-full bg-white text-primary py-3 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-colors shadow-lg hover:shadow-xl">
                  Start Challenge
                </button>
              </div>
            </div>
            <div className="p-5 space-y-2 bg-gradient-to-b from-gray-50 to-white">
              <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-white text-sm font-semibold text-gray-700 transition-all group border border-transparent hover:border-primary/20 hover:shadow-md">
                <span>Resume Biology Notes</span>
                <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </button>
              <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-white text-sm font-semibold text-gray-700 transition-all group border border-transparent hover:border-primary/20 hover:shadow-md">
                <span>Take a Mock Test</span>
                <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </button>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>;
}