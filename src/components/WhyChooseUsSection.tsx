import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Users, Award, Clock, HeadphonesIcon, Sparkles, Check, ArrowRight } from 'lucide-react';

export function WhyChooseUsSection() {
  const features = [
    {
      icon: Shield,
      title: 'Trusted by Thousands',
      description: 'Over 10,000 students trust us for their MDCAT preparation'
    },
    {
      icon: Zap,
      title: 'Updated Content',
      description: 'Latest syllabus-aligned notes and questions updated regularly'
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Learn from top medical professionals and MDCAT toppers'
    },
    {
      icon: Award,
      title: '95% Success Rate',
      description: 'Our students consistently score above average in MDCAT'
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Study anytime, anywhere with our mobile-friendly platform'
    },
    {
      icon: HeadphonesIcon,
      title: 'Dedicated Support',
      description: 'Get help whenever you need it from our support team'
    }
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6"
          >
            <Sparkles className="h-4 w-4" />
            WHY CHOOSE US
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            The <span className="text-primary">Smart Choice</span> for MDCAT
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join Pakistan's fastest-growing MDCAT preparation platform trusted by future doctors
          </p>
        </motion.div>

        {/* Bento Box Style Grid - Unique Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          {/* Large Feature Card - Spans 2 columns */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 group"
          >
            <motion.div
              whileHover={{ y: -8, scale: 1.01 }}
              className="relative h-full bg-white rounded-3xl p-10 border-2 border-primary/20 hover:border-primary shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.8 }}
                  className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center mb-6 shadow-2xl"
                >
                  {React.createElement(features[0].icon, { className: "h-10 w-10 text-white", strokeWidth: 2 })}
                </motion.div>

                <h3 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                  {features[0].title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {features[0].description}
                </p>

                <div className="flex items-center gap-2 text-primary font-semibold">
                  <Check className="h-5 w-5" />
                  <span>Verified by Students</span>
                </div>
              </div>

              {/* Corner Decoration */}
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-tr-full"></div>
            </motion.div>
          </motion.div>

          {/* 2 Medium Cards - Right Side */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.slice(1, 3).map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15, duration: 0.6 }}
                  className="group"
                >
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="relative h-full bg-white rounded-3xl p-8 border-2 border-primary/20 hover:border-primary shadow-xl hover:shadow-2xl transition-all duration-500"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-xl"
                    >
                      <IconComponent className="h-8 w-8 text-white" strokeWidth={2} />
                    </motion.div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Corner Decoration */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-tr-3xl rounded-bl-full"></div>
                    
                    {/* Hover glow */}
                    <div className="absolute inset-0 bg-primary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* 3 Cards in Row */}
          {features.slice(3, 6).map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="lg:col-span-4 group"
              >
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="relative h-full bg-white rounded-3xl p-8 border-2 border-primary/20 hover:border-primary shadow-xl hover:shadow-2xl transition-all duration-500"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-xl"
                  >
                    <IconComponent className="h-8 w-8 text-white" strokeWidth={2} />
                  </motion.div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Corner Decoration */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-tr-3xl rounded-bl-full"></div>
                  
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-primary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-4 bg-primary text-white px-10 py-5 rounded-full shadow-2xl hover:shadow-primary/50 transition-all duration-300 text-lg font-bold group"
          >
            <span>Start Your Free Trial Today</span>
            <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}