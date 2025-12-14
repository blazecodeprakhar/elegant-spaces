/**
 * ModelViewerSection Component
 * 3D Model viewer section for homepage
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ModelViewer from '@/components/3d/ModelViewer';

const ModelViewerSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="divider-gold" />
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-medium">
              Interactive Experience
            </span>
            <span className="divider-gold" />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl font-medium mb-6"
          >
            Explore in 3D
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground leading-relaxed"
          >
            Experience our designs in a whole new way. Interact with this 3D model 
            to explore the space from every angle. Click and drag to rotate, 
            scroll to zoom, and right-click to pan.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <ModelViewer />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8"
        >
          <p className="text-muted-foreground/60 text-sm mb-6">
            Featured: Modern Apartment Design — Gudauri, Georgia
          </p>
          <Link to="/portfolio" className="btn-outline-elegant">
            View Full Portfolio
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ModelViewerSection;
