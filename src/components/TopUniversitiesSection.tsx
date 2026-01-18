import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Users, TrendingUp, MapPin, Star, Sparkles } from 'lucide-react';

export function TopUniversitiesSection() {
  const universities = [
    {
      name: 'Aga Khan University',
      location: 'Karachi',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
      students: '500+',
      rating: '4.9'
    },
    {
      name: 'King Edward Medical University',
      location: 'Lahore',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
      students: '800+',
      rating: '4.8'
    },
    {
      name: 'Dow University',
      location: 'Karachi',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
      students: '600+',
      rating: '4.7'
    },
    {
      name: 'Allama Iqbal Medical College',
      location: 'Lahore',
      image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80',
      students: '700+',
      rating: '4.8'
    }
  ];

  const stats = [
    {
      icon: Users,
      value: '10,000+',
      label: 'Students Enrolled'
    },
    {
      icon: GraduationCap,
      value: '95%',
      label: 'Success Rate'
    },
    {
      icon: Award,
      value: '50+',
      label: 'Partner Universities'
    },
    {
      icon: TrendingUp,
      value: '4.9/5',
      label: 'Student Rating'
    }
  ];

  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), 
                           linear-gradient(to bottom, #333 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-80"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-sm font-bold mb-6 text-white"
          >
            <Sparkles className="h-4 w-4" />
            TOP MEDICAL UNIVERSITIES
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            Your Gateway to{' '}
            <span className="bg-gradient-to-r from-gray-200 via-white to-gray-200 bg-clip-text text-transparent">
              Premier Institutions
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Our students have been accepted into Pakistan's most prestigious medical universities
          </p>
        </motion.div>

        {/* Stats in One Row - Minimalist Design */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300 overflow-hidden"
              >
                {/* Hover Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-2xl"
                  >
                    <stat.icon className="h-8 w-8 text-black" strokeWidth={2.5} />
                  </motion.div>

                  {/* Value */}
                  <div className="text-4xl font-black text-white mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-400 font-semibold uppercase tracking-wider">{stat.label}</div>
                </div>

                {/* Corner Accent */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/5 rounded-tl-full"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Universities in One Row - Elegant Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {universities.map((uni, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.7 }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -12, scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="relative bg-white/5 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500 shadow-2xl hover:shadow-white/10"
              >
                {/* Image with Overlay */}
                <div className="relative h-56 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.7 }}
                    src={uni.image}
                    alt={uni.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                  
                  {/* Floating Stats Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 + 0.3 }}
                    className="absolute top-4 right-4 bg-white/20 backdrop-blur-xl rounded-full px-4 py-2 border border-white/30"
                  >
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-white font-bold text-sm">{uni.rating}</span>
                    </div>
                  </motion.div>

                  {/* University Name on Image */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white text-xl font-black leading-tight mb-2 drop-shadow-2xl">
                      {uni.name}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-300">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm font-semibold">{uni.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Stats Bar */}
                <div className="relative bg-white/10 backdrop-blur-xl p-5 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Users className="h-5 w-5 text-white" />
                      <span className="text-sm font-bold text-white">{uni.students}</span>
                      <span className="text-xs text-gray-400">students</span>
                    </div>
                    
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:shadow-white/20 transition-all"
                    >
                      <GraduationCap className="h-5 w-5 text-black" />
                    </motion.div>
                  </div>
                </div>

                {/* Hover Border Glow */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{
                  boxShadow: '0 0 40px rgba(255,255,255,0.1) inset'
                }}></div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}