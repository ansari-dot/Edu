import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
const testimonials = [{
  name: 'Sarah Ahmed',
  score: '192/200',
  quote: 'The practice tests were exactly like the real exam. I felt so confident walking into the test center.',
  image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80',
  college: 'King Edward Medical University'
}, {
  name: 'Bilal Khan',
  score: '188/200',
  quote: 'The analytics helped me identify my weak areas in Physics. Highly recommended for every MDCAT aspirant.',
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80',
  college: 'Dow University of Health Sciences'
}, {
  name: 'Ayesha Malik',
  score: '195/200',
  quote: 'I loved the mobile-friendly interface. I could practice MCQs anywhere, anytime. It made a huge difference.',
  image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80',
  college: 'Allama Iqbal Medical College'
}];
export function TestimonialsSection() {
  return <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-10 right-10 w-64 h-64 bg-teal-100 rounded-full mix-blend-multiply blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600">
            Join the community of top scorers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => <motion.div key={index} initial={{
          opacity: 0,
          scale: 0.9
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }} transition={{
          delay: index * 0.1
        }} className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 flex flex-col">
              <div className="flex items-center gap-1 mb-6 text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>

              <p className="text-gray-700 text-lg mb-8 italic flex-grow">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <img src={testimonial.image} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover border-2 border-teal-100" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-teal-600 font-semibold text-sm">
                    {testimonial.score}
                  </p>
                  <p className="text-gray-500 text-xs">{testimonial.college}</p>
                </div>
              </div>
            </motion.div>)}
        </div>
      </div>
    </section>;
}