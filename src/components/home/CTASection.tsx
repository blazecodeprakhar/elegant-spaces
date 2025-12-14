/**
 * CTASection Component
 * Call-to-action section for consultation booking
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import heroImage from '@/assets/hero-living-room.jpg';

const CTASection = () => {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Elegant interior design"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-container text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 mb-6"
        >
          <span className="divider-gold" />
          <span className="text-xs uppercase tracking-[0.3em] text-accent font-medium">
            Start Your Journey
          </span>
          <span className="divider-gold" />
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-background mb-6 max-w-3xl mx-auto"
        >
          Let's Discuss Your Project
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-background/80 text-lg md:text-xl font-light max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Ready to transform your space? We're here to bring your vision to life with timeless elegance and precision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/contact"
            className="btn-gold inline-flex items-center justify-center gap-3 group"
          >
            Book Free Consultation
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link
            to="/portfolio"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm uppercase tracking-widest font-medium text-background border border-background/30 hover:bg-background hover:text-foreground transition-all duration-300"
          >
            View Portfolio
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
