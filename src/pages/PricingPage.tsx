import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Check, X, Sparkles, TrendingUp, Shield, Zap, ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export function PricingPage() {
  const plans = [
    {
      name: 'Free Starter',
      price: '0',
      period: 'forever',
      desc: 'Perfect for getting a feel of the platform.',
      features: [
        'Access to 2 chapters per subject',
        '100 Practice MCQs',
        '1 Full-length Mock Test',
        'Basic Progress Tracking',
        'Community Support',
      ],
      notIncluded: [
        'Unlimited Chapter Notes',
        '50,000+ MCQs Bank',
        'Advanced Analytics',
        'Priority Support',
        'Offline Downloads',
      ],
      cta: 'Start for Free',
      variant: 'outline' as const,
      color: 'from-gray-400 to-gray-600',
      popular: false,
    },
    {
      name: 'Premium Success',
      price: '2,999',
      period: 'per year',
      desc: 'Everything you need to ace the MDCAT.',
      features: [
        'Unlimited Access to All Notes',
        '50,000+ MCQs with Explanations',
        '20+ Full-length Mock Tests',
        'Advanced Performance Analytics',
        'Priority Email Support',
        'Subject-wise Weakness Analysis',
        'Daily Study Plan',
        'Offline Content Downloads',
        'Video Explanations',
        'Performance Badges & Rewards',
      ],
      notIncluded: [],
      cta: 'Get Premium Access',
      variant: 'primary' as const,
      popular: true,
      color: 'from-primary to-red-600',
      savings: 'Save 40%',
    },
  ];

  const testimonials = [
    {
      name: 'Ahmed Khan',
      score: '192/200',
      university: 'King Edward Medical University',
      quote: 'The best investment I made for my MDCAT preparation!',
      avatar: 'AK',
    },
    {
      name: 'Ayesha Ali',
      score: '188/200',
      university: 'Aga Khan Medical University',
      quote: 'Premium plan helped me identify and fix my weak areas.',
      avatar: 'AA',
    },
    {
      name: 'Bilal Ahmed',
      score: '195/200',
      university: 'Dow Medical College',
      quote: 'Worth every penny! The mock tests are incredibly accurate.',
      avatar: 'BA',
    },
  ];

  const faqs = [
    {
      q: 'Can I upgrade from Free to Premium anytime?',
      a: 'Yes! You can upgrade to Premium at any time and gain instant access to all features.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept all major credit/debit cards, JazzCash, EasyPaisa, and bank transfers.',
    },
    {
      q: 'Is there a money-back guarantee?',
      a: 'Yes, we offer a 7-day money-back guarantee if you\'re not satisfied with Premium.',
    },
    {
      q: 'Can multiple students use one Premium account?',
      a: 'Each Premium subscription is for individual use only to ensure accurate progress tracking.',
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
            backgroundImage: 'url(https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)'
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
              PRICING PLANS
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
            >
              Simple,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-200">
                Transparent
              </span>{' '}
              Pricing
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl md:text-2xl text-red-50 max-w-3xl mx-auto leading-relaxed"
            >
              Invest in your future medical career. Choose the plan that fits
              your preparation needs.
            </motion.p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative -mt-16 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {plans.map((plan, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2, duration: 0.6 }}
                  whileHover={{ y: -12, scale: plan.popular ? 1.02 : 1 }}
                  className="relative"
                >
                  <div
                    className={`relative h-full bg-white rounded-3xl p-10 shadow-2xl border-2 transition-all duration-500 ${
                      plan.popular
                        ? 'border-primary hover:shadow-primary/20'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    {/* Popular Badge */}
                    {plan.popular && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, type: 'spring' }}
                        className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-red-600 text-white px-6 py-2 rounded-full text-sm font-black uppercase tracking-wide shadow-xl flex items-center gap-2"
                      >
                        <Star className="h-4 w-4 fill-current" />
                        Most Popular
                        <Star className="h-4 w-4 fill-current" />
                      </motion.div>
                    )}

                    {/* Savings Badge */}
                    {plan.savings && (
                      <div className="absolute top-6 right-6 bg-red-100 text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase">
                        {plan.savings}
                      </div>
                    )}

                    {/* Gradient Glow */}
                    {plan.popular && (
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-red-500/5 rounded-3xl" />
                    )}

                    <div className="relative">
                      {/* Icon */}
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.8 }}
                        className={`w-20 h-20 bg-gradient-to-br ${plan.color} rounded-3xl flex items-center justify-center mb-6 shadow-2xl mx-auto`}
                      >
                        {plan.popular ? (
                          <Shield className="h-10 w-10 text-white" strokeWidth={2.5} />
                        ) : (
                          <Zap className="h-10 w-10 text-white" strokeWidth={2.5} />
                        )}
                      </motion.div>

                      <div className="text-center mb-8">
                        <h3 className="text-3xl font-bold text-gray-900 mb-2">
                          {plan.name}
                        </h3>
                        <p className="text-gray-600 mb-6">{plan.desc}</p>
                        <div className="flex items-baseline justify-center">
                          <span className="text-5xl font-black text-gray-900">
                            Rs. {plan.price}
                          </span>
                          <span className="text-gray-500 ml-2 font-semibold">
                            /{plan.period}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-4 mb-8">
                        {plan.features.map((feature, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 + i * 0.05 }}
                            className="flex items-start gap-3"
                          >
                            <div className="bg-primary rounded-xl p-1.5 mt-0.5 flex-shrink-0">
                              <Check className="h-4 w-4 text-white" strokeWidth={3} />
                            </div>
                            <span className="text-gray-700 font-medium">
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                        {plan.notIncluded.map((feature, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: 0.8 + (plan.features.length + i) * 0.05,
                            }}
                            className="flex items-start gap-3 opacity-40"
                          >
                            <div className="bg-gray-200 rounded-xl p-1.5 mt-0.5 flex-shrink-0">
                              <X className="h-4 w-4 text-gray-500" strokeWidth={3} />
                            </div>
                            <span className="text-gray-500 font-medium">
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      <Button
                        variant={plan.variant}
                        size="lg"
                        className={`w-full shadow-xl group ${
                          plan.popular ? 'shadow-primary/30' : ''
                        }`}
                      >
                        {plan.cta}
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-16 text-center"
            >
              <p className="text-gray-600 mb-4 text-lg">
                Have questions about our plans?
              </p>
              <Button variant="ghost" className="group">
                Contact Support
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                <TrendingUp className="h-4 w-4" />
                SUCCESS STORIES
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Trusted by{' '}
                <span className="text-primary">Top Performers</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                See what our Premium students achieved in their MDCAT
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-xl border-2 border-gray-100 hover:border-primary transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="relative">
                      {/* Avatar */}
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-red-600 rounded-2xl flex items-center justify-center text-white font-black text-xl mb-4 shadow-xl">
                        {testimonial.avatar}
                      </div>

                      {/* Quote */}
                      <p className="text-gray-700 font-medium mb-6 leading-relaxed">
                        "{testimonial.quote}"
                      </p>

                      {/* Student Info */}
                      <div className="border-t border-gray-200 pt-4">
                        <p className="font-bold text-gray-900 mb-1">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-primary font-bold mb-1">
                          Score: {testimonial.score}
                        </p>
                        <p className="text-sm text-gray-600">
                          {testimonial.university}
                        </p>
                      </div>

                      {/* Stars */}
                      <div className="flex gap-1 mt-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-5 w-5 fill-red-400 text-red-400"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                <Sparkles className="h-4 w-4" />
                FREQUENTLY ASKED QUESTIONS
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Got Questions?
              </h2>
              <p className="text-xl text-gray-600">
                We've got answers
              </p>
            </motion.div>

            <div className="space-y-6">
              {faqs.map((faq, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-gray-100 hover:border-primary transition-all duration-300">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {faq.q}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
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
                Ready to Ace Your MDCAT?
              </h2>
              <p className="text-xl text-gray-100 mb-10 max-w-2xl mx-auto">
                Start your journey to medical school today with our Premium plan
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="white"
                  size="lg"
                  className="shadow-2xl group"
                >
                  Get Premium Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              <p className="text-sm text-gray-200 mt-6">
                7-day money-back guarantee • Cancel anytime
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </motion.div>
  );
}
