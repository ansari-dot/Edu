import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
export function CTASection() {
  return <section className="py-24 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-blue-900 opacity-90" />

      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div animate={{
        rotate: 360
      }} transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'linear'
      }} className="absolute -top-1/2 -right-1/2 w-[100%] h-[100%] border border-white/5 rounded-full" />
        <motion.div animate={{
        rotate: -360
      }} transition={{
        duration: 25,
        repeat: Infinity,
        ease: 'linear'
      }} className="absolute -bottom-1/2 -left-1/2 w-[80%] h-[80%] border border-white/5 rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8
      }}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Get unlimited access to all notes, video lectures, and practice
            tests. Start your free 7-day trial today.
          </p>

          <Button variant="primary" size="lg" className="text-lg px-10 py-4 shadow-blue-500/25">
            Start Your Free Trial Today
          </Button>

          <p className="mt-6 text-sm text-gray-400">
            No credit card required. Cancel anytime.
          </p>
        </motion.div>
      </div>
    </section>;
}