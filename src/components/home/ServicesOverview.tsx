/**
 * ServicesOverview Component
 * Grid of services with elegant icons and descriptions
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Palette, Layers, Move3D, Lightbulb, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Palette,
    title: 'Full Interior Design',
    description: 'Complete design solutions from concept to installation, tailored to your lifestyle.',
  },
  {
    icon: Move3D,
    title: '3D Visualization',
    description: 'Experience your space before it\'s built with photorealistic 3D renderings.',
  },
  {
    icon: Layers,
    title: 'Space Planning',
    description: 'Strategic layout optimization to maximize flow, function, and aesthetic appeal.',
  },
  {
    icon: Lightbulb,
    title: 'Color Consultation',
    description: 'Expert color palette selection to create the perfect ambiance for your home.',
  },
];

const ServicesOverview = () => {
  return (
    <section className="py-24 lg:py-32 bg-secondary/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="divider-gold" />
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-medium">
              What We Do
            </span>
            <span className="divider-gold" />
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6"
          >
            Our Design Services
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground leading-relaxed"
          >
            From initial concept to final styling, we offer comprehensive design services 
            to transform your vision into a beautifully curated reality.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 bg-card rounded-lg card-elegant text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors duration-500">
                <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors duration-500" />
              </div>
              <h3 className="font-serif text-xl font-medium mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-accent hover:text-gold-dark font-medium text-sm uppercase tracking-widest transition-colors duration-300 group"
          >
            Explore All Services
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesOverview;
