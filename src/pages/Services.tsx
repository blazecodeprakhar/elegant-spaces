/**
 * Services Page
 * Detailed list of interior design services
 */

import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Palette,
  Layers,
  Move3D,
  Lightbulb,
  Sofa,
  Wrench,
  ArrowRight,
  Check,
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/shared/PageHeader';
import projectKitchen from '@/assets/project-kitchen.jpg';
import heroImage from '@/assets/hero-living-room.jpg';

const services = [
  {
    icon: Palette,
    title: 'Full Interior Design',
    description:
      'Complete design solutions from initial concept to final installation. We manage every aspect of your project, ensuring a cohesive and stunning result.',
    features: [
      'Initial consultation and space assessment',
      'Concept development and mood boards',
      'Furniture and fixture selection',
      'Color and material specification',
      'Project management and installation oversight',
    ],
    price: 'From ₹4,20,000',
  },
  {
    icon: Move3D,
    title: '3D Visualization',
    description:
      'Experience your space before construction begins with photorealistic 3D renderings. Perfect for visualizing design concepts and making confident decisions.',
    features: [
      'Photorealistic 3D room renderings',
      'Virtual walkthroughs',
      'Multiple design option comparisons',
      'Material and finish previews',
      'Interactive 3D model viewing',
    ],
    price: 'From ₹1,30,000',
  },
  {
    icon: Layers,
    title: 'Space Planning',
    description:
      'Strategic layout optimization to maximize the flow, function, and aesthetic appeal of your space. Ideal for renovations or optimizing existing layouts.',
    features: [
      'Traffic flow analysis',
      'Furniture layout optimization',
      'Storage solutions planning',
      'Zoning for different activities',
      'Scale drawings and floor plans',
    ],
    price: 'From ₹70,000',
  },
  {
    icon: Lightbulb,
    title: 'Color Consultation',
    description:
      'Expert guidance on selecting the perfect color palette to create the ambiance you desire. Transform your space with the power of color.',
    features: [
      'Color psychology assessment',
      'Custom palette development',
      'Paint finish recommendations',
      'Coordination with existing elements',
      'Sample testing and review',
    ],
    price: 'From ₹40,000',
  },
  {
    icon: Sofa,
    title: 'Furniture Selection',
    description:
      'Access our curated network of furniture sources and receive expert guidance on selecting pieces that perfectly complement your space.',
    features: [
      'Personalized furniture sourcing',
      'Custom furniture design',
      'Upholstery selection',
      'Accessory and art curation',
      'Trade pricing access',
    ],
    price: 'From ₹80,000',
  },
  {
    icon: Wrench,
    title: 'Renovation Consulting',
    description:
      'Expert guidance through your renovation project, from contractor selection to design decisions that maximize your investment.',
    features: [
      'Scope of work development',
      'Contractor coordination',
      'Material and finish selection',
      'Budget optimization strategies',
      'Quality control oversight',
    ],
    price: 'From ₹1,70,000',
  },
];

const faqs = [
  {
    question: 'How long does a typical project take?',
    answer:
      'Project timelines vary based on scope. A single room typically takes 6-8 weeks, while a full home can take 3-6 months. We provide a detailed timeline during our initial consultation.',
  },
  {
    question: 'Do you work within a budget?',
    answer:
      'Absolutely! We work with various budgets and are transparent about costs from the start. We help you prioritize spending to achieve the best results within your means.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We primarily serve the New York metropolitan area for in-person projects. However, we offer virtual design services nationwide for clients outside our local area.',
  },
  {
    question: 'Can I keep some of my existing furniture?',
    answer:
      "Of course! We often incorporate existing pieces that are meaningful to you or simply work well in the space. We'll help you determine what to keep and what to replace.",
  },
];

const Services = () => {
  return (
    <>
      <Helmet>
        <title>Services | Elegant Spaces Design</title>
        <meta
          name="description"
          content="Explore our interior design services: full design, 3D visualization, space planning, color consultation, and more. Transform your space with Elegant Spaces."
        />
      </Helmet>

      <Layout>
        <PageHeader
          title="Our Services"
          subtitle="What We Offer"
          description="Comprehensive interior design services tailored to bring your vision to life"
        />

        {/* Services Grid */}
        <section className="py-20 lg:py-28">
          <div className="section-container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-lg p-8 card-elegant group"
                >
                  {/* Icon */}
                  <div className="w-14 h-14 mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors duration-500">
                    <service.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors duration-500" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-xl font-medium mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="pt-6 border-t border-border">
                    <span className="text-accent font-medium">{service.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 lg:py-28 bg-secondary/30">
          <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <img
                  src={projectKitchen}
                  alt="Beautiful kitchen design process"
                  className="rounded-lg w-full h-[400px] lg:h-[500px] object-cover"
                />
              </motion.div>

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
                    How We Work
                  </span>
                </motion.span>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="font-serif text-3xl md:text-4xl font-medium mb-8"
                >
                  Our Design Process
                </motion.h2>

                <div className="space-y-6">
                  {[
                    { step: '01', title: 'Discovery', desc: 'We learn about your lifestyle, preferences, and goals for the space.' },
                    { step: '02', title: 'Concept', desc: 'We develop design concepts with mood boards and initial layouts.' },
                    { step: '03', title: 'Design', desc: 'We refine the design with detailed specifications and 3D visualizations.' },
                    { step: '04', title: 'Implementation', desc: 'We oversee installation to ensure every detail is perfect.' },
                  ].map((item, index) => (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-6"
                    >
                      <span className="font-serif text-3xl text-accent font-medium">{item.step}</span>
                      <div>
                        <h3 className="font-medium text-lg mb-1">{item.title}</h3>
                        <p className="text-muted-foreground text-sm">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 lg:py-28">
          <div className="section-container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-3 mb-6"
                >
                  <span className="divider-gold" />
                  <span className="text-xs uppercase tracking-[0.3em] text-accent font-medium">
                    FAQ
                  </span>
                  <span className="divider-gold" />
                </motion.span>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="font-serif text-3xl md:text-4xl font-medium"
                >
                  Common Questions
                </motion.h2>
              </div>

              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-card rounded-lg p-6"
                  >
                    <h3 className="font-medium text-lg mb-3">{faq.question}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Elegant interior design"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-foreground/90" />
          </div>

          <div className="section-container relative z-10 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6 text-background"
            >
              Let's Discuss Your Project
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-background/80 text-lg md:text-xl font-light max-w-xl mx-auto mb-10 leading-relaxed"
            >
              Schedule a free consultation to explore how our services can transform your space.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/contact" className="btn-gold inline-flex items-center gap-3 group">
                Get Started
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Services;
