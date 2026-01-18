import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckSquare, FileText, ArrowRight } from 'lucide-react';
const features = [{
  title: 'Comprehensive Notes',
  description: 'Detailed, easy-to-understand notes covering the entire MDCAT syllabus. Updated for 2024.',
  icon: BookOpen,
  color: 'green',
  borderColor: 'border-green-500',
  iconColor: 'text-green-500',
  bgColor: 'bg-green-50'
}, {
  title: 'Topic-wise MCQs',
  description: 'Practice with over 50,000+ MCQs sorted by topic and difficulty level to master every concept.',
  icon: CheckSquare,
  color: 'blue',
  borderColor: 'border-blue-500',
  iconColor: 'text-blue-500',
  bgColor: 'bg-blue-50'
}, {
  title: 'Full Length Tests',
  description: 'Simulate the real exam environment with timed full-length practice tests and detailed analytics.',
  icon: FileText,
  color: 'purple',
  borderColor: 'border-purple-500',
  iconColor: 'text-purple-500',
  bgColor: 'bg-purple-50'
}];
export function FeaturesSection() {
  return <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-600">
            We provide a complete ecosystem for your MDCAT preparation journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: index * 0.1
        }} whileHover={{
          y: -8,
          scale: 1.02
        }} className={`bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 ${feature.borderColor}`}>
              <div className={`w-14 h-14 rounded-lg ${feature.bgColor} flex items-center justify-center mb-6`}>
                <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {feature.description}
              </p>

              <a href="#" className={`inline-flex items-center font-semibold ${feature.iconColor} hover:underline`}>
                Learn more <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </motion.div>)}
        </div>
      </div>
    </section>;
}