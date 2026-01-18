import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import {
  BookOpen,
  CheckSquare,
  BarChart2,
  Clock,
  Smartphone,
  Download,
  Zap,
  Award,
  Sparkles,
  TrendingUp,
  Target,
  Users,
  Brain,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

export function FeaturesPage() {
  const features = [
    {
      icon: BookOpen,
      title: 'Comprehensive Notes',
      desc: 'Detailed, chapter-wise notes for Biology, Chemistry, Physics, and English covering the complete MDCAT syllabus.',
      color: 'from-primary to-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-primary',
    },
    {
      icon: CheckSquare,
      title: '50,000+ MCQs',
      desc: 'Extensive question bank with difficulty levels ranging from easy to hard, including past paper questions.',
      color: 'from-red-500 to-red-700',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
    },
    {
      icon: BarChart2,
      title: 'Smart Analytics',
      desc: 'Track your progress with detailed performance reports. Identify weak areas and focus your preparation.',
      color: 'from-gray-600 to-gray-800',
      bgColor: 'bg-gray-50',
      iconColor: 'text-gray-700',
    },
    {
      icon: Clock,
      title: 'Timed Mock Tests',
      desc: 'Simulate the real exam environment with full-length mock tests and subject-wise timed quizzes.',
      color: 'from-primary to-red-700',
      bgColor: 'bg-red-50',
      iconColor: 'text-primary',
    },
    {
      icon: Smartphone,
      title: 'Mobile Friendly',
      desc: 'Study on the go with our fully responsive platform. Access your notes and practice tests anywhere.',
      color: 'from-red-400 to-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-500',
    },
    {
      icon: Download,
      title: 'Offline Access',
      desc: 'Download notes and study material for offline access. Never let internet connectivity stop your learning.',
      color: 'from-gray-700 to-gray-900',
      bgColor: 'bg-gray-50',
      iconColor: 'text-gray-800',
    },
    {
      icon: Zap,
      title: 'Instant Feedback',
      desc: 'Get immediate explanations for every MCQ. Understand why an answer is correct or incorrect.',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
    },
    {
      icon: Award,
      title: 'Performance Badges',
      desc: 'Earn badges and achievements as you complete chapters and tests to stay motivated.',
      color: 'from-primary to-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-primary',
    },
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      desc: 'Personalized study plans based on your performance and learning patterns.',
      color: 'from-gray-600 to-gray-800',
      bgColor: 'bg-gray-50',
      iconColor: 'text-gray-700',
    },
  ];

  const highlights = [
    {
      title: 'Data-Driven Preparation',
      description:
        'Stop guessing where you stand. Our advanced analytics engine analyzes your performance in real-time to show you exactly which topics need more attention.',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
      benefits: [
        'Subject-wise performance breakdown',
        'Time management analysis',
        'Comparison with top performers',
        'Personalized improvement recommendations',
      ],
    },
    {
      title: 'Practice Like Never Before',
      description:
        'Access the largest collection of MDCAT questions with detailed explanations. Every question is carefully curated by experts to match exam standards.',
      image:
        'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80',
      benefits: [
        'Past paper questions from all boards',
        'Topic-wise categorized MCQs',
        'Difficulty level indicators',
        'Video explanations for tough questions',
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col"
    >
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden text-white py-32 h-[700px] flex items-center">
          {/* Background Image */}
          <div className="absolute inset-0 bg-cover bg-center" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)'
          }} />
          
          {/* Overlay - Same as Home Page */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-bold mb-6"
            >
              <Sparkles className="h-4 w-4 text-white" />
              POWERFUL FEATURES
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
            >
              Everything You Need to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-red-400 to-red-300">
                Succeed
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto mb-10 leading-relaxed"
            >
              A complete toolkit designed specifically for MDCAT aspirants to
              maximize their potential and achieve their dreams.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 shadow-2xl group"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                <Target className="h-4 w-4" />
                ALL FEATURES
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Designed for{' '}
                <span className="text-primary">Your Success</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Every feature is crafted with one goal: helping you ace MDCAT
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.6 }}
                  whileHover={{ y: -12, scale: 1.02 }}
                  className="group"
                >
                  <div className="relative h-full bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-primary overflow-hidden">
                    {/* Gradient overlay on hover */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                    />

                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                      className={`relative w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-2xl`}
                    >
                      <feature.icon className="h-8 w-8 text-white" strokeWidth={2.5} />
                    </motion.div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {feature.desc}
                    </p>

                    {/* Corner decoration */}
                    <div className="absolute bottom-0 right-0 w-24 h-24 bg-primary/5 rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        {highlights.map((highlight, idx) => (
          <section
            key={idx}
            className={`py-24 ${
              idx % 2 === 0 ? 'bg-white' : 'bg-gradient-to-br from-gray-50 to-white'
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                className={`grid md:grid-cols-2 gap-16 items-center ${
                  idx % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={idx % 2 === 1 ? 'md:order-2' : ''}
                >
                  <div className="relative">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      src={highlight.image}
                      alt={highlight.title}
                      className="rounded-3xl shadow-2xl w-full"
                    />
                    {/* Decorative elements */}
                    <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-red-500/20 rounded-full blur-3xl" />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={idx % 2 === 1 ? 'md:order-1' : ''}
                >
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                    <TrendingUp className="h-4 w-4" />
                    FEATURE SPOTLIGHT
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                    {highlight.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {highlight.description}
                  </p>
                  <ul className="space-y-4 mb-8">
                    {highlight.benefits.map((benefit, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="bg-primary rounded-xl p-2 mt-0.5">
                          <CheckSquare className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-gray-700 font-medium text-lg">
                          {benefit}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                  <Button className="group shadow-xl shadow-primary/30">
                    Explore This Feature
                    <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA Section */}
        <section className="relative py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/10 rounded-full"
            />
          </div>

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Start Your Success Story Today
              </h2>
              <p className="text-xl text-gray-100 mb-10 max-w-2xl mx-auto">
                Join thousands of students who are already preparing smarter
                with EduPreps. Start your free trial now!
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="white"
                  size="lg"
                  className="shadow-2xl group"
                >
                  Get Started for Free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              <p className="text-sm text-gray-200 mt-6">
                No credit card required • Start in seconds • Cancel anytime
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </motion.div>
  );
}
