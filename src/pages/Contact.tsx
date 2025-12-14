/**
 * Contact Page
 * PERFECT alignment for cards, map & form (PC + Mobile)
 */

import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const contactCards = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['12 Wellness Street,', 'Demo City, 123456'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+91 98765 43210'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['contact@elegantspaces.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon – Sat: 9:00 AM – 6:00 PM', 'Sunday: Closed'],
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formPayload = new FormData();
      // Add access key for Web3Forms
      formPayload.append("access_key", "eccf24e4-acfa-411e-939e-685bba8c6131");

      // Append form data manually since we are using controlled inputs
      formPayload.append("name", formData.name);
      formPayload.append("email", formData.email);
      formPayload.append("phone", formData.phone);
      formPayload.append("message", formData.message);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formPayload
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        toast({
          title: 'Message Sent!',
          description: "We'll get back to you within 24 hours.",
        });
        // Reset form data
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
        });
      } else {
        toast({
          title: 'Error',
          description: data.message || "Something went wrong. Please try again.",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: "Failed to send message. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Elegant Spaces Design</title>
      </Helmet>

      <Layout>
        <PageHeader
          title="Get in Touch"
          subtitle="Contact Us"
          description="For general questions or concerns, reach out to us anytime."
        />

        <section className="py-20 lg:py-28 bg-[#FDFCF8]">
          <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

              {/* Left Column: Info Cards + Map */}
              <div className="order-2 lg:order-1 space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  {contactCards.map((card, i) => (
                    <motion.div
                      key={card.title}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-[#FAF9F6] rounded-xl p-6 border border-transparent hover:border-accent/10 hover:shadow-md transition-all duration-300 group flex flex-col justify-center h-full"
                    >
                      <div className="w-10 h-10 mb-4 rounded-full bg-[#EFECE5] flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                        <card.icon size={20} strokeWidth={1.5} />
                      </div>
                      <h3 className="font-serif text-lg font-medium mb-2 text-[#2C2C2C]">{card.title}</h3>
                      <div className="space-y-1 text-muted-foreground/80 text-sm leading-relaxed">
                        {card.lines.map((line, idx) => (
                          <p key={idx}>{line}</p>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Map */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="rounded-xl overflow-hidden shadow-md h-[300px] w-full"
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20USA!5e0!3m2!1sen!2sin!4v1718000000000!5m2!1sen!2sin"
                    className="w-full h-full border-0 grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                    loading="lazy"
                    title="Office Location"
                  />
                </motion.div>
              </div>

              {/* Right Column: Contact Form */}
              <motion.div
                className="order-1 lg:order-2 bg-white rounded-2xl p-8 lg:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border/20 h-full"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="mb-8">
                  <h2 className="font-serif text-3xl md:text-4xl font-medium mb-3 text-[#2C2C2C]">Send Us a Message</h2>
                  <p className="text-muted-foreground text-[15px]">Fill out the form below and we'll get back to you soon.</p>
                </div>

                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2.5">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">Full Name <span className="text-red-500">*</span></Label>
                      <Input
                        name="name"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        className="h-12 bg-[#FAFAFA] border-border/30 focus:border-accent/50 focus:bg-white text-base rounded-lg transition-all duration-300"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2.5">
                        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">Phone</Label>
                        <Input
                          name="phone"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={handleChange}
                          className="h-12 bg-[#FAFAFA] border-border/30 focus:border-accent/50 focus:bg-white text-base rounded-lg transition-all duration-300"
                        />
                      </div>
                      <div className="space-y-2.5">
                        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">Email</Label>
                        <Input
                          type="email"
                          name="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="h-12 bg-[#FAFAFA] border-border/30 focus:border-accent/50 focus:bg-white text-base rounded-lg transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">Message <span className="text-red-500">*</span></Label>
                      <Textarea
                        rows={6}
                        name="message"
                        required
                        placeholder="How can we help you?"
                        value={formData.message}
                        onChange={handleChange}
                        className="bg-[#FAFAFA] border-border/30 focus:border-accent/50 focus:bg-white text-base rounded-lg transition-all duration-300 resize-none p-4"
                      />
                    </div>

                    <Button className="w-full h-14 bg-[#1C1C1C] hover:bg-black text-white text-sm font-semibold tracking-widest uppercase rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 mt-4" disabled={isSubmitting}>
                      {isSubmitting ? 'Sending...' : (
                        <span className="flex items-center justify-center gap-3">
                          <Send size={16} />
                          SEND MESSAGE
                        </span>
                      )}
                    </Button>
                  </form>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-serif font-medium mb-3 text-[#2C2C2C]">Message Sent Successfully</h3>
                    <p className="text-muted-foreground max-w-xs mx-auto leading-relaxed">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-8 variant-outline text-xs tracking-widest uppercase"
                    >
                      Send Another Message
                    </Button>
                  </div>
                )}
              </motion.div>

            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Contact;
