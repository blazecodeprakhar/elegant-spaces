/**
 * FAQSection Component
 * Common questions accordion
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "What is the typical timeline for an interior design project?",
        answer: "Timelines vary based on project scope. A single room might take 4-6 weeks, while a full home renovation can take 3-6 months. We provide a detailed schedule during our initial consultation."
    },
    {
        question: "Do you work with a specific budget range?",
        answer: "We work with a variety of budgets and pride ourselves on transparency. However, our expertise lies in luxury and high-end residential projects where quality and bespoke details are prioritized."
    },
    {
        question: "Can you work with my existing furniture?",
        answer: "Absolutely! We love incorporating cherished pieces into new designs. We can refinish, reupholster, or simply position your existing items to shine in the new layout."
    },
    {
        question: "Do you offer remote design services?",
        answer: "Yes, we offer E-Design services for clients worldwide. This includes virtual consultations, digital mood boards, and shopping lists so you can implement the design at your own pace."
    },
    {
        question: "How are design fees structured?",
        answer: "We offer both flat-fee packages for well-defined scopes and hourly rates for consultation-based work. We'll recommend the best structure for your specific project during our discovery call."
    }
];

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-card/50">
            <div className="section-container">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
                    {/* Header */}
                    <div className="lg:col-span-5">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-3 mb-6"
                        >
                            <span className="divider-gold" />
                            <span className="text-xs uppercase tracking-[0.3em] text-accent font-medium">
                                Clarification
                            </span>
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6"
                        >
                            FAQ Common Questions
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-muted-foreground text-lg mb-8"
                        >
                            Have a question? We're here to help. If you don't see your question listed here, feel free to reach out directly.
                        </motion.p>

                        <motion.a
                            href="/contact"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="btn-outline-elegant inline-block"
                        >
                            Contact Support
                        </motion.a>
                    </div>

                    {/* Accordion */}
                    <div className="lg:col-span-7">
                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-background border border-border/50 rounded-lg overflow-hidden"
                                >
                                    <button
                                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                        className="w-full flex items-center justify-between p-6 text-left hover:bg-accent/5 transition-colors duration-300"
                                    >
                                        <span className={`font-medium text-lg pr-8 ${openIndex === index ? 'text-accent' : 'text-foreground'}`}>
                                            {faq.question}
                                        </span>
                                        <span className={`flex-shrink-0 transition-transform duration-300 transform ${openIndex === index ? 'text-accent rotate-180' : 'text-muted-foreground'}`}>
                                            {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                        </span>
                                    </button>
                                    <AnimatePresence>
                                        {openIndex === index && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                            >
                                                <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                                                    {faq.answer}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
