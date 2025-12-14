/**
 * WhyChooseUs Component
 * Trust and experience section with statistics
 */

import { motion } from 'framer-motion';
import { Award, Users, Clock, Star } from 'lucide-react';
import projectBedroom from '@/assets/project-bedroom.jpg';

const stats = [
  { icon: Clock, value: '10+', label: 'Years Experience' },
  { icon: Users, value: '200+', label: 'Happy Clients' },
  { icon: Award, value: '50+', label: 'Design Awards' },
  { icon: Star, value: '5.0', label: 'Client Rating' },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 lg:py-32 bg-primary text-primary-foreground overflow-hidden">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="divider-gold" />
              <span className="text-xs uppercase tracking-[0.3em] text-accent font-medium">
                Why Choose Us
              </span>
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6 leading-tight"
            >
              Experience the Art of{' '}
              <span className="italic text-accent">Timeless</span> Design
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-primary-foreground/70 leading-relaxed mb-8"
            >
              Led by Alex Sharma, a designer with over a decade of experience, we pride 
              ourselves on blending elegance with functionality. Our clients love the 
              personalized attention and beautiful results we deliver. Every project is 
              a unique journey of transformation.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4 mb-10"
            >
              {[
                'Personalized design solutions tailored to your lifestyle',
                'Expert craftsmanship with attention to every detail',
                'Transparent communication throughout the process',
                'On-time delivery within your budget',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span className="text-primary-foreground/80">{item}</span>
                </li>
              ))}
            </motion.ul>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                  <div className="font-serif text-2xl lg:text-3xl font-medium text-accent">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-primary-foreground/60 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-lg overflow-hidden">
              <img
                src={projectBedroom}
                alt="Elegant bedroom design showcase"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 lg:-left-12 bg-accent text-accent-foreground p-6 rounded-lg shadow-gold">
              <div className="font-serif text-3xl font-medium">10+</div>
              <div className="text-xs uppercase tracking-wider">Years of Excellence</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
