/**
 * Testimonials Component
 * Client reviews with elegant styling
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Mehta',
    role: 'Homeowner, Manhattan',
    content:
      'Elegant Spaces turned my apartment into a home I absolutely adore. Alex understood my vision from the very first meeting and translated it into a space that exceeds all my expectations. The attention to detail is remarkable.',
    rating: 5,
  },
  {
    id: 2,
    name: 'John & Sarah Davidson',
    role: 'Family Home, Brooklyn',
    content:
      "Working with Alex was a game-changer for our family's living space. They managed to create a home that's both child-friendly and elegant—something we thought was impossible. We couldn't be happier with the results.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Michael Chen',
    role: 'Penthouse, Upper East Side',
    content:
      'The 3D visualization service was incredible—I could see exactly what my space would look like before any work began. The final result matched perfectly. Truly exceptional design work.',
    rating: 5,
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 lg:py-32 bg-cream-dark/50">
      <div className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Header */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="divider-gold" />
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-medium">
              Testimonials
            </span>
            <span className="divider-gold" />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-16"
          >
            What Our Clients Say
          </motion.h2>

          {/* Testimonial Card */}
          <div className="relative mt-20">
            {/* Watermark Quote Icon - Large and subtle behind content */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 -z-10">
              <Quote size={120} className="text-accent/10 fill-accent/5" />
            </div>

            <div className="relative z-10 min-h-[300px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="flex flex-col items-center"
                >
                  {/* Rating Stars - Centered and Elegant */}
                  <div className="flex justify-center gap-1.5 mb-8">
                    {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                      <Star key={i} size={20} className="fill-accent text-accent" />
                    ))}
                  </div>

                  {/* Quote Text */}
                  <blockquote className="max-w-3xl mx-auto font-serif text-2xl md:text-3xl lg:text-3xl leading-relaxed text-foreground/90 mb-10 italic">
                    "{testimonials[currentIndex].content}"
                  </blockquote>

                  {/* Author Details */}
                  <div className="text-center">
                    <div className="font-serif text-lg font-medium text-foreground tracking-wide mb-1">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground/80">
                      {testimonials[currentIndex].role}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation - Polished with Arrows and Dots */}
            <div className="flex items-center justify-center gap-8 mt-16">
              <button
                onClick={prev}
                className="group w-14 h-14 rounded-full border border-border/50 bg-background/50 hover:bg-accent hover:border-accent hover:text-white transition-all duration-300 flex items-center justify-center shadow-sm hover:shadow-gold"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={22} className="text-muted-foreground group-hover:text-white transition-colors" />
              </button>

              {/* Dots */}
              <div className="flex items-center gap-3">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-500 ${index === currentIndex
                        ? 'w-8 bg-accent shadow-sm'
                        : 'w-2 bg-border hover:bg-accent/40'
                      }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="group w-14 h-14 rounded-full border border-border/50 bg-background/50 hover:bg-accent hover:border-accent hover:text-white transition-all duration-300 flex items-center justify-center shadow-sm hover:shadow-gold"
                aria-label="Next testimonial"
              >
                <ChevronRight size={22} className="text-muted-foreground group-hover:text-white transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
