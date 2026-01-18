import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Card } from '../components/ui/Card';
import { Users, Target, Award, Heart, Sparkles, TrendingUp, BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';

export function AboutPage() {
  const team = [
    {
      name: 'Dr. Sarah Ahmed',
      role: 'Biology Lead',
      initials: 'SA',
      color: 'bg-gradient-to-br from-red-400 to-red-600',
      description: 'MBBS, 15+ years teaching experience'
    },
    {
      name: 'Prof. Ali Khan',
      role: 'Physics Expert',
      initials: 'AK',
      color: 'bg-gradient-to-br from-gray-600 to-gray-800',
      description: 'PhD Physics, Gold Medalist'
    },
    {
      name: 'Dr. Fatima Zara',
      role: 'Chemistry Head',
      initials: 'FZ',
      color: 'bg-gradient-to-br from-primary to-red-700',
      description: 'PhD Chemistry, Award Winner'
    },
    {
      name: 'Mr. Bilal Hassan',
      role: 'English Instructor',
      initials: 'BH',
      color: 'bg-gradient-to-br from-gray-700 to-gray-900',
      description: 'MA English, IELTS Expert'
    },
  ];

  const values = [
    {
      icon: Target,
      title: 'Precision',
      desc: 'Focused content that targets exactly what appears in the exam.',
      color: 'from-red-400 to-red-600'
    },
    {
      icon: Users,
      title: 'Accessibility',
      desc: 'Quality education accessible to students from all backgrounds.',
      color: 'from-gray-600 to-gray-800'
    },
    {
      icon: Award,
      title: 'Excellence',
      desc: 'Setting high standards for study material and practice tests.',
      color: 'from-primary to-red-700'
    },
    {
      icon: Heart,
      title: 'Student First',
      desc: 'Every feature is designed with student success in mind.',
      color: 'from-red-500 to-red-700'
    },
  ];

  const stats = [
    { number: '10,000+', label: 'Students Enrolled', icon: Users },
    { number: '95%', label: 'Success Rate', icon: TrendingUp },
    { number: '50,000+', label: 'Practice Questions', icon: BookOpen },
    { number: '24/7', label: 'Support Available', icon: CheckCircle2 },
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
        {/* Hero Section with Background Image */}
        <section className="relative overflow-hidden text-white py-32 h-[700px] flex items-center">
          {/* Background Image */}
          <div className="absolute inset-0 bg-cover bg-center" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)'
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
              ABOUT EDUPREPS
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
            >
              Empowering Future{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-200">
                Doctors
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl md:text-2xl text-red-50 max-w-3xl mx-auto leading-relaxed"
            >
              We're on a mission to democratize medical education in Pakistan by
              providing high-quality, accessible preparation resources for MDCAT.
            </motion.p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-white relative -mt-16 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="relative group"
                >
                  <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-primary/20 hover:border-primary transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                      className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl"
                    >
                      <stat.icon className="h-6 w-6 text-white" />
                    </motion.div>
                    <div className="text-4xl font-black text-gray-900 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                  <Sparkles className="h-4 w-4" />
                  OUR STORY
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Transforming Medical{' '}
                  <span className="text-primary">Education</span>
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Founded in 2023, EduPreps started with a simple observation:
                  students were spending thousands on academies but still lacked
                  conceptual clarity. We set out to change that.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Today, we help thousands of students across Pakistan prepare
                  for their medical entrance exams with confidence. Our platform
                  combines expert-curated content with smart technology to
                  personalize learning.
                </p>
                <Button className="group shadow-2xl shadow-primary/30">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="grid grid-cols-2 gap-6">
                  <motion.img
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ duration: 0.3 }}
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80"
                    alt="Students studying"
                    className="rounded-3xl shadow-2xl object-cover h-64 w-full"
                  />
                  <motion.img
                    whileHover={{ scale: 1.05, rotate: -2 }}
                    transition={{ duration: 0.3 }}
                    src="https://images.unsplash.com/photo-1576091160550-217358c7e618?auto=format&fit=crop&w=500&q=80"
                    alt="Medical equipment"
                    className="rounded-3xl shadow-2xl mt-12 object-cover h-64 w-full"
                  />
                </div>
                {/* Decorative element */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-red-300/20 rounded-full blur-3xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="relative py-24 bg-gray-900 text-white overflow-hidden">
          {/* Background Decorations */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 -right-20 w-96 h-96 bg-red-400/10 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-bold mb-6">
                <Sparkles className="h-4 w-4 text-white" />
                OUR VALUES
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                The Principles That{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-400">
                  Guide Us
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Every decision we make is rooted in these core values
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  whileHover={{ y: -12, scale: 1.05 }}
                  className="group"
                >
                  <div className="relative h-full bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 shadow-2xl">
                    {/* Gradient glow on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`} />
                    
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                      className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 shadow-2xl`}
                    >
                      <value.icon className="h-8 w-8 text-white" strokeWidth={2.5} />
                    </motion.div>

                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{value.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                <Sparkles className="h-4 w-4" />
                OUR TEAM
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Meet Our <span className="text-primary">Expert Educators</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The brilliant minds behind our world-class content
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  whileHover={{ y: -12 }}
                  className="group text-center"
                >
                  <div className="relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-primary">
                    {/* Decorative blur */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                      className={`relative w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-black ${member.color} text-white shadow-2xl`}
                    >
                      {member.initials}
                      {/* Pulse effect */}
                      <div className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-0 group-hover:opacity-75" />
                    </motion.div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-primary font-bold mb-2">{member.role}</p>
                    <p className="text-sm text-gray-600">{member.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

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
                Ready to Start Your Journey?
              </h2>
              <p className="text-xl text-gray-100 mb-10 max-w-2xl mx-auto">
                Join thousands of students who are already preparing smarter, not harder.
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
                No credit card required • Full access to features
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </motion.div>
  );
}
