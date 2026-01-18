import React, { useEffect, useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, TrendingUp, Award } from 'lucide-react';
import gsap from 'gsap';
import { Button } from './ui/Button';
interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  cta: string;
  stats?: {
    icon: any;
    value: string;
    label: string;
  }[];
}
const slides: Slide[] = [{
  id: 1,
  image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  title: 'Ace Your MDCAT Exam',
  subtitle: 'Join 10,000+ students who achieved their medical school dreams with our comprehensive preparation platform.',
  cta: 'Start Learning Now',
  stats: [{
    icon: Award,
    value: '95%',
    label: 'Success Rate'
  }, {
    icon: TrendingUp,
    value: '10K+',
    label: 'Students'
  }, {
    icon: Sparkles,
    value: '50K+',
    label: 'MCQs'
  }]
}, {
  id: 2,
  image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  title: 'Master Every Subject',
  subtitle: 'Comprehensive notes, practice MCQs, and mock tests for Biology, Chemistry, Physics, and English - all in one place.',
  cta: 'Explore Subjects',
  stats: [{
    icon: Award,
    value: '150+',
    label: 'Chapters'
  }, {
    icon: TrendingUp,
    value: '20+',
    label: 'Mock Tests'
  }, {
    icon: Sparkles,
    value: '24/7',
    label: 'Access'
  }]
}, {
  id: 3,
  image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  title: 'Track Your Progress',
  subtitle: 'Smart analytics and personalized insights help you identify weak areas and improve your score systematically.',
  cta: 'View Dashboard',
  stats: [{
    icon: Award,
    value: 'Real-time',
    label: 'Analytics'
  }, {
    icon: TrendingUp,
    value: 'Smart',
    label: 'Insights'
  }, {
    icon: Sparkles,
    value: 'Personal',
    label: 'Reports'
  }]
}];
export function ImageSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };
  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };
  useEffect(() => {
    autoplayRef.current = setInterval(nextSlide, 6000);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, []);
  useEffect(() => {
    const tl = gsap.timeline();
    slides.forEach((_, index) => {
      if (index !== currentSlide && slideRefs.current[index]) {
        gsap.set(slideRefs.current[index], {
          opacity: 0,
          zIndex: 0
        });
      }
    });
    if (slideRefs.current[currentSlide]) {
      tl.to(slideRefs.current[currentSlide], {
        opacity: 1,
        zIndex: 1,
        duration: 1,
        ease: 'power2.inOut'
      });
      if (textRefs.current[currentSlide]) {
        const title = textRefs.current[currentSlide]?.querySelector('h1');
        const subtitle = textRefs.current[currentSlide]?.querySelector('p');
        const button = textRefs.current[currentSlide]?.querySelector('button');
        const stats = textRefs.current[currentSlide]?.querySelectorAll('.stat-item');
        tl.fromTo([title, subtitle], {
          y: 40,
          opacity: 0
        }, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out'
        }, '-=0.6');
        if (stats && stats.length > 0) {
          tl.fromTo(stats, {
            y: 20,
            opacity: 0,
            scale: 0.9
          }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.7)'
          }, '-=0.4');
        }
        tl.fromTo(button, {
          y: 20,
          opacity: 0,
          scale: 0.95
        }, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.7)'
        }, '-=0.3');
      }
    }
  }, [currentSlide]);
  return <div className="relative h-[700px] w-full overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {slides.map((slide, index) => <div key={slide.id} ref={el => slideRefs.current[index] = el} className="absolute inset-0 w-full h-full opacity-0">
          <div className="absolute inset-0 bg-cover bg-center" style={{
        backgroundImage: `url(${slide.image})`
      }} />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />

          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center pt-20">
            <div ref={el => textRefs.current[index] = el} className="max-w-3xl text-white">
              <h1 className="font-heading text-5xl md:text-7xl font-black mb-6 leading-tight">
                {slide.title.split(' ').map((word, i) => <span key={i} className={i === slide.title.split(' ').length - 1 ? 'bg-gradient-to-r from-primary via-red-500 to-red-600 bg-clip-text text-transparent' : ''}>
                    {word}{' '}
                  </span>)}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed font-medium">
                {slide.subtitle}
              </p>

              {slide.stats && <div className="flex flex-wrap gap-6 mb-8">
                  {slide.stats.map((stat, idx) => <div key={idx} className="stat-item flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20">
                      <div className="bg-primary/20 p-2 rounded-xl">
                        <stat.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-2xl font-black font-heading">
                          {stat.value}
                        </div>
                        <div className="text-xs text-gray-300 font-semibold">
                          {stat.label}
                        </div>
                      </div>
                    </div>)}
                </div>}

              <Button size="lg" className="text-lg px-10 py-6 shadow-2xl shadow-primary/50 hover:shadow-glow-lg font-black">
                {slide.cta}
              </Button>
            </div>
          </div>
        </div>)}

      <button onClick={() => {
      prevSlide();
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    }} className="absolute right-24 bottom-8 p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-xl transition-all z-10 border border-white/20 hover:scale-110 hover:shadow-glow">
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button onClick={() => {
      nextSlide();
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    }} className="absolute right-8 bottom-8 p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-xl transition-all z-10 border border-white/20 hover:scale-110 hover:shadow-glow">
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, index) => <button key={index} onClick={() => {
        goToSlide(index);
        if (autoplayRef.current) clearInterval(autoplayRef.current);
      }} className={`h-2 rounded-full transition-all duration-500 ${currentSlide === index ? 'bg-primary w-12 shadow-glow' : 'bg-white/50 hover:bg-white w-2'}`} />)}
      </div>
    </div>;
}