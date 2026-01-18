import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, BookOpen, Brain, Trophy, ArrowRight, Sparkles } from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      icon: UserPlus,
      title: 'Sign Up Free',
      description: 'Create your account in seconds and get instant access to our learning platform.'
    },
    {
      icon: BookOpen,
      title: 'Study Smart',
      description: 'Access comprehensive notes and practice MCQs tailored to the MDCAT syllabus.'
    },
    {
      icon: Brain,
      title: 'Practice Tests',
      description: 'Take mock tests in real exam conditions and track your performance.'
    },
    {
      icon: Trophy,
      title: 'Ace MDCAT',
      description: 'Join thousands of successful students who achieved their medical school dreams.'
    }
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6"
          >
            <Sparkles className="h-4 w-4" />
            HOW IT WORKS
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Your Path to <span className="text-primary">MDCAT Success</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Four simple steps to transform your preparation and achieve your dream score
          </p>
        </motion.div>

        {/* Single Row Layout with Connecting Line */}
        <div className="relative">
          {/* Horizontal connecting line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20">
            <motion.div
              className="h-full bg-primary"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              style={{ transformOrigin: 'left' }}
            />
          </div>

          {/* Cards in One Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
                className="relative group"
              >
                {/* Arrow between cards (hidden on last card and mobile) */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute -right-3 top-24 z-20">
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.2 + 0.5 }}
                    >
                      <ArrowRight className="h-6 w-6 text-primary drop-shadow-lg" strokeWidth={3} />
                    </motion.div>
                  </div>
                )}

                <motion.div
                  whileHover={{ y: -10, scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white rounded-3xl p-8 border-2 border-primary/20 hover:border-primary transition-all duration-300 shadow-xl hover:shadow-2xl h-full"
                >
                  {/* Step Number Badge */}
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-black text-xl shadow-2xl z-10 border-4 border-white"
                  >
                    {idx + 1}
                  </motion.div>

                  {/* Large Icon Circle */}
                  <div className="flex justify-center mb-6 mt-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                      className="relative w-28 h-28 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-all duration-300"
                    >
                      <step.icon className="h-14 w-14 text-primary group-hover:text-white transition-colors duration-300" strokeWidth={2} />
                      
                      {/* Rotating ring */}
                      <motion.div
                        className="absolute inset-0 rounded-full border-4 border-primary/30 border-t-primary"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                      />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {step.description}
                    </p>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-tr-3xl rounded-bl-full"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-primary/5 rounded-bl-3xl rounded-tr-full"></div>

                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-primary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-primary text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 text-lg"
          >
            Start Your Journey Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}