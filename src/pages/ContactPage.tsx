import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Sparkles,
  Clock,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

export function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+92 300 1234567',
      description: 'Mon-Fri from 9am to 6pm',
      color: 'from-primary to-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'support@edupreps.com',
      description: 'We reply within 24 hours',
      color: 'from-red-500 to-red-700',
      bgColor: 'bg-red-50',
    },
    {
      icon: MapPin,
      title: 'Office',
      value: '123 Education City',
      description: 'Lahore, Pakistan',
      color: 'from-gray-600 to-gray-800',
      bgColor: 'bg-gray-50',
    },
  ];

  const faqs = [
    {
      question: 'How quickly can I expect a response?',
      answer:
        'We typically respond to all inquiries within 24 hours during business days.',
    },
    {
      question: 'Do you offer phone support?',
      answer:
        'Yes! Premium members get priority phone support from our team.',
    },
    {
      question: 'Can I schedule a demo call?',
      answer:
        'Absolutely! Contact us to schedule a personalized platform walkthrough.',
    },
  ];

  const socialLinks = [
    { name: 'Facebook', followers: '50K+' },
    { name: 'Instagram', followers: '35K+' },
    { name: 'YouTube', followers: '25K+' },
    { name: 'Twitter', followers: '15K+' },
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
            backgroundImage: 'url(https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)'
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
              <MessageCircle className="h-4 w-4 text-white" />
              CONTACT US
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
            >
              Let's{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-200">
                Connect
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl md:text-2xl text-red-50 max-w-3xl mx-auto leading-relaxed"
            >
              We're here to help you with any questions about your MDCAT
              preparation journey.
            </motion.p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative -mt-16 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 mb-20">
              {contactMethods.map((method, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  whileHover={{ y: -12, scale: 1.05 }}
                  className="group"
                >
                  <div className="relative h-full bg-white rounded-3xl p-8 shadow-2xl border-2 border-gray-100 hover:border-primary transition-all duration-500">
                    {/* Gradient glow on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="relative">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.8 }}
                        className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center mb-6 shadow-2xl`}
                      >
                        <method.icon className="h-8 w-8 text-white" strokeWidth={2.5} />
                      </motion.div>

                      <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                        {method.title}
                      </h3>
                      <p className="text-lg font-semibold text-primary mb-2">
                        {method.value}
                      </p>
                      <p className="text-gray-600">{method.description}</p>
                    </div>

                    {/* Corner decoration */}
                    <div className="absolute bottom-0 right-0 w-24 h-24 bg-primary/5 rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <Card className="p-10 shadow-2xl border-2 border-gray-100">
                    {submitted ? (
                      <div className="h-full flex flex-col items-center justify-center text-center py-20">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', duration: 0.6 }}
                          className="bg-gradient-to-br from-primary to-red-600 p-6 rounded-full text-white mb-8 shadow-2xl"
                        >
                          <CheckCircle2 className="h-16 w-16" strokeWidth={2.5} />
                        </motion.div>
                        <h3 className="text-4xl font-bold text-gray-900 mb-4">
                          Message Sent Successfully!
                        </h3>
                        <p className="text-lg text-gray-600 mb-10 max-w-md">
                          Thank you for reaching out. Our team will get back to
                          you within 24 hours.
                        </p>
                        <Button
                          onClick={() => setSubmitted(false)}
                          variant="outline"
                          className="group"
                        >
                          Send Another Message
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                          <h3 className="text-3xl font-bold text-gray-900 mb-2">
                            Send us a Message
                          </h3>
                          <p className="text-gray-600">
                            Fill out the form below and we'll get back to you soon
                          </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <Input
                            label="First Name"
                            placeholder="John"
                            required
                          />
                          <Input label="Last Name" placeholder="Doe" required />
                        </div>
                        <Input
                          label="Email Address"
                          type="email"
                          placeholder="john@example.com"
                          required
                        />
                        <Input
                          label="Phone Number"
                          type="tel"
                          placeholder="+92 300 1234567"
                        />
                        <Input
                          label="Subject"
                          placeholder="How can we help?"
                          required
                        />

                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">
                            Message
                          </label>
                          <textarea
                            rows={6}
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none font-medium"
                            placeholder="Tell us more about your inquiry..."
                            required
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full shadow-xl shadow-primary/30 group"
                          size="lg"
                          isLoading={isSubmitting}
                        >
                          {isSubmitting ? (
                            'Sending...'
                          ) : (
                            <>
                              Send Message
                              <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </>
                          )}
                        </Button>
                      </form>
                    )}
                  </Card>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-8">
                {/* Quick FAQs */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <Card className="p-8 shadow-xl border-2 border-gray-100">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-red-600 rounded-2xl flex items-center justify-center shadow-xl">
                        <Sparkles className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Quick FAQs
                      </h3>
                    </div>
                    <div className="space-y-6">
                      {faqs.map((faq, idx) => (
                        <div key={idx} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                          <h4 className="font-bold text-gray-900 mb-2">
                            {faq.question}
                          </h4>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.div>

                {/* Office Hours */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <Card className="p-8 shadow-xl border-2 border-gray-100 bg-gradient-to-br from-primary/5 to-transparent">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded-2xl flex items-center justify-center shadow-xl">
                        <Clock className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Office Hours
                      </h3>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-700">
                          Monday - Friday
                        </span>
                        <span className="text-primary font-bold">9am - 6pm</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-700">
                          Saturday
                        </span>
                        <span className="text-primary font-bold">10am - 4pm</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-700">
                          Sunday
                        </span>
                        <span className="text-gray-500 font-bold">Closed</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>

                {/* Social Media */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Card className="p-8 shadow-xl border-2 border-gray-100">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">
                      Follow Us
                    </h3>
                    <div className="space-y-3">
                      {socialLinks.map((social, idx) => (
                        <motion.a
                          key={idx}
                          href="#"
                          whileHover={{ x: 8 }}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-primary/5 transition-colors group"
                        >
                          <span className="font-semibold text-gray-700 group-hover:text-primary transition-colors">
                            {social.name}
                          </span>
                          <span className="text-sm text-gray-500 font-bold">
                            {social.followers}
                          </span>
                        </motion.a>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section (Placeholder) */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl h-96 bg-gradient-to-br from-gray-100 to-gray-200"
            >
              {/* Map placeholder - replace with actual map integration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Visit Our Office
                  </h3>
                  <p className="text-gray-600">
                    123 Education City, Lahore, Pakistan
                  </p>
                </div>
              </div>
            </motion.div>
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
                Prefer to Get Started Right Away?
              </h2>
              <p className="text-xl text-gray-100 mb-10 max-w-2xl mx-auto">
                Sign up now and start your MDCAT preparation journey with our free
                trial
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="white"
                  size="lg"
                  className="shadow-2xl group"
                >
                  Start Free Trial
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
