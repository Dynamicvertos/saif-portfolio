'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import { HiMail, HiChat, HiGlobe } from 'react-icons/hi';

const contactMethods = [
  {
    icon: FaEnvelope,
    title: 'Email',
    value: 'saifsiddiqui9161412190@gmail.com',
    link: 'mailto:saifsiddiqui9161412190@gmail.com',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    borderColor: 'hover:border-red-400/30',
  },
  {
    icon: FaPhone,
    title: 'Phone',
    value: '+91 9161412190',
    link: 'tel:+919161412190',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    borderColor: 'hover:border-emerald-400/30',
  },
  {
    icon: FaLinkedin,
    title: 'LinkedIn',
    value: 'linkedin.com/in/saifshaikh0786',
    link: 'https://www.linkedin.com/in/saifshaikh0786/',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    borderColor: 'hover:border-blue-400/30',
  },
  {
    icon: FaGithub,
    title: 'GitHub',
    value: 'github.com/Saifshaikh0786',
    link: 'https://github.com/Saifshaikh0786',
    color: 'text-white',
    bg: 'bg-white/10',
    borderColor: 'hover:border-white/30',
  },
  {
    icon: FaMapMarkerAlt,
    title: 'Location',
    value: 'Ballia, Uttar Pradesh 277207, India',
    link: 'https://maps.google.com/?q=Ballia,Uttar+Pradesh',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
    borderColor: 'hover:border-amber-400/30',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // Construct mailto link
    const mailtoLink = `mailto:saifsiddiqui9161412190@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    
    window.open(mailtoLink, '_blank');
    
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="chip mb-4">📬 Contact</span>
            <h1 className="section-title mt-4">
              Let&apos;s{' '}
              <span className="gradient-text">Connect</span>
            </h1>
            <p className="section-subtitle mx-auto mt-4">
              Have a project in mind, want to collaborate, or just say hi? I&apos;d love to hear from you. 
              Drop me a message and I&apos;ll get back to you as soon as possible.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatedSection>
              <div className="glass-card p-6 mb-6">
                <h3 className="text-lg font-display font-bold text-white mb-2">Get In Touch</h3>
                <p className="text-dark-400 text-sm leading-relaxed">
                  I&apos;m currently available for freelance projects, internships, and full-time opportunities. 
                  Whether you want to discuss a potential collaboration or just chat about cloud architecture and 
                  distributed systems, feel free to reach out!
                </p>
                <div className="flex items-center gap-2 mt-4">
                  <span className="status-dot" />
                  <span className="text-sm text-accent-emerald">Usually responds within 24 hours</span>
                </div>
              </div>
            </AnimatedSection>

            {contactMethods.map((method, i) => (
              <AnimatedSection key={method.title} delay={i * 0.1}>
                <a
                  href={method.link}
                  target={method.title !== 'Phone' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`glass-card-hover p-4 flex items-center gap-4 group ${method.borderColor}`}
                >
                  <div className={`w-12 h-12 ${method.bg} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <method.icon className={method.color} size={20} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-dark-500 uppercase tracking-wider">{method.title}</div>
                    <div className="text-white text-sm font-medium truncate">{method.value}</div>
                  </div>
                </a>
              </AnimatedSection>
            ))}

            {/* Availability Card */}
            <AnimatedSection delay={0.5}>
              <div className="glass-card p-6 bg-gradient-to-br from-primary-500/5 to-accent-purple/5 border-primary-500/10">
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <HiGlobe className="text-primary-400" size={18} />
                  Availability
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-dark-400">Timezone</span>
                    <span className="text-dark-200 font-mono">IST (UTC+5:30)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-dark-400">Working Hours</span>
                    <span className="text-dark-200 font-mono">9 AM – 11 PM IST</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-dark-400">Status</span>
                    <span className="flex items-center gap-1.5 text-accent-emerald">
                      <span className="status-dot" />
                      Open to Work
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-dark-400">Preferred</span>
                    <span className="text-dark-200">Email / LinkedIn</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Contact Form */}
          <AnimatedSection className="lg:col-span-3" delay={0.2}>
            <div className="glass-card p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary-400/10 rounded-xl flex items-center justify-center">
                  <HiChat className="text-primary-400" size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-white">Send a Message</h3>
                  <p className="text-xs text-dark-500">Fill out the form and I&apos;ll respond ASAP</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-dark-300 font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dark-300 font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-dark-300 font-medium mb-2">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all duration-300 appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-dark-900">Select a subject</option>
                    <option value="Project Collaboration" className="bg-dark-900">Project Collaboration</option>
                    <option value="Job Opportunity" className="bg-dark-900">Job Opportunity</option>
                    <option value="Freelance Work" className="bg-dark-900">Freelance Work</option>
                    <option value="Technical Consultation" className="bg-dark-900">Technical Consultation</option>
                    <option value="General Inquiry" className="bg-dark-900">General Inquiry</option>
                    <option value="Just Saying Hi" className="bg-dark-900">Just Saying Hi! 👋</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-dark-300 font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell me about your project, idea, or just say hi..."
                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all duration-300 resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 ${
                    status === 'sent'
                      ? 'bg-accent-emerald'
                      : 'bg-gradient-to-r from-primary-600 to-accent-purple hover:shadow-lg hover:shadow-primary-500/25'
                  }`}
                >
                  {status === 'sending' ? (
                    <>
                      <FaSpinner className="animate-spin" size={18} />
                      Sending...
                    </>
                  ) : status === 'sent' ? (
                    <>
                      <FaCheckCircle size={18} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <FaPaperPlane size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </AnimatedSection>
        </div>

        {/* Map Section (Decorative) */}
        <AnimatedSection>
          <div className="glass-card p-6 mt-12 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
                <FaMapMarkerAlt className="text-primary-400" />
                Based in India
              </h3>
              <span className="text-xs text-dark-500">Ballia, Uttar Pradesh</span>
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden bg-dark-800/50 border border-dark-700/50">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115076.25847395745!2d84.09289!3d25.7586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3992f2f4d0e78cf5%3A0x47e1d36fa742e1a1!2sBallia%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1711144800000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(20%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent pointer-events-none" />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
