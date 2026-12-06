'use client';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaHeart, FaArrowUp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const footerLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Experience', href: '/experience' },
  { name: 'Projects', href: '/projects' },
  { name: 'Skills', href: '/skills' },
  { name: 'Contact', href: '/contact' },
];

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/Saifshaikh0786', icon: FaGithub },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/saifshaikh0786/', icon: FaLinkedin },
  { name: 'Email', href: 'mailto:saifsiddiqui9161412190@gmail.com', icon: FaEnvelope },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-dark-800/50">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-900/50 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-display font-bold text-white">
                Saif Siddique<span className="gradient-text">.</span>
              </span>
            </Link>
            <p className="mt-4 text-dark-400 max-w-md leading-relaxed">
              Software Engineering Intern specializing in Cloud-Native Architecture, DevOps, and Full-Stack Development. 
              Building scalable, distributed systems that power modern applications.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-dark-800/50 rounded-xl text-dark-400 hover:text-white hover:bg-primary-500/10 hover:border-primary-500/20 border border-transparent transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-dark-400 hover:text-primary-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-dark-400">
                <FaMapMarkerAlt className="mt-1 text-primary-400 shrink-0" size={14} />
                Ballia, Uttar Pradesh 277207
              </li>
              <li className="flex items-center gap-3 text-sm text-dark-400">
                <FaPhone className="text-primary-400 shrink-0" size={14} />
                +91 9161412190
              </li>
              <li className="flex items-center gap-3 text-sm text-dark-400">
                <FaEnvelope className="text-primary-400 shrink-0" size={14} />
                <a href="mailto:saifsiddiqui9161412190@gmail.com" className="hover:text-primary-400 transition-colors truncate">
                  saifsiddiqui9161412190@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm flex items-center gap-1">
            © {new Date().getFullYear()} Saif Siddique. Built with <FaHeart className="text-accent-pink" size={12} /> using Next.js & Tailwind CSS
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 bg-dark-800/50 rounded-xl text-dark-400 hover:text-primary-400 hover:bg-primary-500/10 border border-dark-700/50 hover:border-primary-500/20 transition-all duration-300"
          >
            <FaArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
