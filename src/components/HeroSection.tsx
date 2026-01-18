import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/Button';
export function HeroSection() {
  return <section className="relative overflow-hidden bg-gradient-to-br from-teal-500 via-blue-500 to-blue-600 text-white min-h-[90vh] flex items-center">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div animate={{
        y: [0, -20, 0],
        opacity: [0.3, 0.6, 0.3]
      }} transition={{
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut'
      }} className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full mix-blend-overlay blur-3xl opacity-20" />
        <motion.div animate={{
        y: [0, 30, 0],
        opacity: [0.2, 0.5, 0.2]
      }} transition={{
        duration: 7,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 1
      }} className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300 rounded-full mix-blend-overlay blur-3xl opacity-20" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              #1 Trusted MDCAT Platform
            </span>
          </motion.div>

          <motion.h1 initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.2
        }} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Ace Your MDCAT with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-teal-200">
              Unstoppable Confidence
            </span>
          </motion.h1>

          <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.4
        }} className="text-xl md:text-2xl text-blue-50 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of future doctors. Master every concept with our
            adaptive tests, comprehensive notes, and expert guidance.
          </motion.p>

          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.6
        }} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="white" size="lg" className="w-full sm:w-auto group">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white/10 hover:text-white">
              View Success Stories
            </Button>
          </motion.div>
        </div>
      </div>
    </section>;
}