/**
 * ProcessSection Component
 * Visualizing the interior design workflow
 */

import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Hammer, Home } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: 'Consultation',
        description: 'We meet to discuss your vision, budget, and lifestyle requirements.',
        icon: MessageSquare,
    },
    {
        id: 2,
        title: 'Concept & Design',
        description: 'We create detailed mood boards, layout plans, vs 3D visualizations.',
        icon: PenTool,
    },
    {
        id: 3,
        title: 'Execution',
        description: 'Our team manages the construction, sourcing, and installation process.',
        icon: Hammer,
    },
    {
        id: 4,
        title: 'Final Reveal',
        description: 'We style the space perfectly for the final handover of your dream home.',
        icon: Home,
    },
];

const ProcessSection = () => {
    return (
        <section className="py-24 lg:py-32 bg-background">
            <div className="section-container">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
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
                        <span className="divider-gold" />
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6"
                    >
                        Our Design Process
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-muted-foreground text-lg"
                    >
                        From the initial sketch to the final touch, we ensure a seamless and enjoyable journey
                        transforming your space into elegance.
                    </motion.p>
                </div>

                {/* Steps Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[60px] left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent/30 to-transparent -z-10" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative bg-card p-8 pt-12 rounded-xl border border-border/50 hover:border-accent/30 hover:shadow-soft transition-all duration-500 text-center"
                        >
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                                <div className="w-20 h-20 rounded-full bg-background border-4 border-card flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                        <step.icon size={32} />
                                    </div>
                                </div>
                            </div>

                            <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold absolute top-4 right-4 shadow-md">
                                {step.id}
                            </div>

                            <h3 className="font-serif text-2xl font-medium mb-4 group-hover:text-accent transition-colors duration-300">
                                {step.title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
