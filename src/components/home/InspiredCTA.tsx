/**
 * InspiredCTA Component
 * Mid-page call to action
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import heroImage from '@/assets/hero-living-room.jpg';

const InspiredCTA = () => {
    return (
        <section className="relative py-20 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={heroImage}
                    alt="Elegant interior design"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-foreground/80" />
            </div>

            <div className="section-container relative z-10 text-center text-background">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
                        Inspired by What You See?
                    </h2>
                    <p className="text-background/80 text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                        Explore our comprehensive portfolio to start envisioning the possibilities for your own home.
                    </p>
                    <Link
                        to="/portfolio"
                        className="btn-gold inline-flex items-center gap-3"
                    >
                        View Full Portfolio
                        <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default InspiredCTA;
