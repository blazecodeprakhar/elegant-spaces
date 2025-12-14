/**
 * FeaturedProjects Component
 * Elegant carousel gallery with centered active image
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SwipeGallery from '../SwipeGallery/SwipeGallery';

const FeaturedProjects = () => {
  return (
    <section className="py-24 lg:py-32 overflow-hidden bg-cream-dark/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="divider-gold" />
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-medium">
              Visual Journey
            </span>
            <span className="divider-gold" />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-4"
          >
            Step Into A World Where Every Frame Captures The Essence Of <span className="italic text-accent">Beauty</span> And Innovation
          </motion.h2>
        </div>
      </div>

      {/* New Swipe Gallery */}
      <div className="relative px-0 md:px-8 w-full flex justify-center">
        <SwipeGallery />
      </div>

      {/* View All CTA */}
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/portfolio" className="btn-outline-elegant inline-flex items-center gap-3">
            View Full Portfolio
            <ChevronRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
