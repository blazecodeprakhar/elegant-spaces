/**
 * About Page
 * Designer bio and company story
 */

import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Heart, Sparkles, Target } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/shared/PageHeader';
import designerPortrait from '@/assets/designer-portrait.jpg';
import projectOffice from '@/assets/project-office.jpg';

const values = [
  {
    icon: Heart,
    title: 'Passion for Design',
    description: 'Every project is approached with genuine love for creating beautiful, functional spaces.',
  },
  {
    icon: Target,
    title: 'Client-Focused',
    description: 'Your vision guides our design process, ensuring spaces that truly reflect your personality.',
  },
  {
    icon: Sparkles,
    title: 'Attention to Detail',
    description: 'From material selection to final styling, every element is carefully considered.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We maintain the highest standards of quality in every aspect of our work.',
  },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Elegant Spaces Design</title>
        <meta
          name="description"
          content="Meet Alex Sharma, founder of Elegant Spaces Design with 10+ years of experience creating personalized, elegant interior designs."
        />
      </Helmet>

      <Layout>
        <PageHeader
          title="About Us"
          subtitle="Our Story"
          description="Discover the passion and expertise behind Elegant Spaces Design"
        />

        {/* Designer Bio Section */}
        <section className="py-20 lg:py-28">
          <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative rounded-lg overflow-hidden">
                  <img
                    src={designerPortrait}
                    alt="Alex Sharma, Principal Designer"
                    className="w-full h-[500px] lg:h-[600px] object-cover"
                  />
                </div>
                {/* Accent decoration */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-accent rounded-lg -z-10" />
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
                    Meet the Designer
                  </span>
                </motion.span>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6"
                >
                  Alex Sharma
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 }}
                  className="text-accent font-medium uppercase tracking-widest text-sm mb-6"
                >
                  Principal Designer & Founder
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="space-y-4 text-muted-foreground leading-relaxed mb-8"
                >
                  <p>
                    Alex Sharma is the creative mind behind Elegant Spaces Design. With a passion
                    for modern aesthetics and a keen eye for detail, Alex has spent the last decade
                    creating spaces that are not only beautiful but also deeply personal to each client.
                  </p>
                  <p>
                    After graduating from the Parsons School of Design and working with several
                    prestigious design firms in New York, Alex founded Elegant Spaces with a clear
                    mission: to make luxury interior design accessible while never compromising on
                    quality or personal attention.
                  </p>
                  <p>
                    "I believe that a well-designed space can truly transform the way people live
                    and feel. My goal is to create homes that inspire, comfort, and reflect the
                    unique personality of each client."
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <Link
                    to="/contact"
                    className="btn-hero inline-flex items-center gap-3 group"
                  >
                    Work With Alex
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Approach Section */}
        <section className="py-20 lg:py-28 bg-secondary/30">
          <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Content */}
              <div className="order-2 lg:order-1">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-3 mb-6"
                >
                  <span className="divider-gold" />
                  <span className="text-xs uppercase tracking-[0.3em] text-accent font-medium">
                    Our Approach
                  </span>
                </motion.span>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="font-serif text-3xl md:text-4xl font-medium mb-6"
                >
                  Design Philosophy
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="space-y-4 text-muted-foreground leading-relaxed"
                >
                  <p>
                    At Elegant Spaces, we approach each project with a fresh perspective. We listen
                    closely to your needs, understand your lifestyle, and craft designs that reflect
                    your personality while ensuring every space is functional and welcoming.
                  </p>
                  <p>
                    Our design process is collaborative and transparent. We believe in keeping you
                    involved at every step, from initial concept through final installation. This
                    ensures that the end result is not just beautiful, but truly yours.
                  </p>
                  <p>
                    We specialize in creating timeless interiors that blend elegance with everyday
                    functionality. Whether you're looking for a complete home transformation or a
                    single room refresh, we bring the same level of dedication and creativity to
                    every project.
                  </p>
                </motion.div>
              </div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-1 lg:order-2"
              >
                <div className="relative rounded-lg overflow-hidden">
                  <img
                    src={projectOffice}
                    alt="Elegant home office design"
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 lg:py-28 bg-[#FDFCF8]">
          <div className="section-container">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 mb-6"
              >
                <span className="divider-gold" />
                <span className="text-xs uppercase tracking-[0.3em] text-accent font-medium">
                  Our Values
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
                What Drives Us
              </motion.h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center">
                    <value.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl font-medium mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={projectOffice}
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
              Ready to Start Your Project?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-background/80 text-lg md:text-xl font-light max-w-xl mx-auto mb-10 leading-relaxed"
            >
              Let's discuss your vision and explore how we can transform your space.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/contact" className="btn-gold inline-flex items-center gap-3 group">
                Book a Consultation
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default About;
