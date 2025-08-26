'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const socialLinks = [
  { name: 'INSTAGRAM', href: 'https://instagram.com/rachelphotography', external: true },
  { name: 'FACEBOOK', href: 'https://facebook.com/rachelphotography', external: true },
  { name: 'PINTEREST', href: 'https://pinterest.com/rachelphotography', external: true },
];

const quickLinks = [
  { name: 'PORTFOLIO', sectionId: 'portfolio' },
  { name: 'ABOUT', sectionId: 'about' },
  { name: 'TESTIMONIALS', sectionId: 'testimonials' },
  { name: 'PRINT SHOP', href: '/print-shop' },
];

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-gray-50 border-t border-gray-100">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">

          {/* Logo and Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.8 }}
            className="flex flex-col items-center md:items-start"
          >
            <div className="mb-6">
              <Image
                src="/assets/RG_Monogram_BLACK-300x300.png"
                alt="Rachel Gabrielse Photography Logo"
                width={80}
                height={80}
                className="opacity-90"
                priority={false}
              />
            </div>
            <h3 className="font-playfair text-2xl md:text-3xl text-gray-900 mb-4 text-center md:text-left">
              RACHEL GABRIELSE
            </h3>
            <p className="font-lora text-sm text-gray-600 tracking-wide uppercase text-center md:text-left">
              Fine Art Wedding Photography
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.8 }}
            className="flex flex-col items-center md:items-start"
          >
            <h4 className="font-lora text-lg text-gray-900 mb-6 tracking-wide uppercase">
              Quick Links
            </h4>
            <nav className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  viewport={{ once: true, amount: 0.8 }}
                >
                  {link.sectionId ? (
                    <button
                      onClick={() => scrollToSection(link.sectionId)}
                      className="block font-lora text-sm text-gray-600 hover:text-gray-900 transition-colors duration-300 tracking-wide text-left"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      href={link.href || '#'}
                      className="block font-lora text-sm text-gray-600 hover:text-gray-900 transition-colors duration-300 tracking-wide"
                    >
                      {link.name}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.8 }}
            className="flex flex-col items-center md:items-start"
          >
            <h4 className="font-lora text-lg text-gray-900 mb-6 tracking-wide uppercase">
              Follow Me
            </h4>
            <nav className="space-y-3">
              {socialLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true, amount: 0.8 }}
                >
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-lora text-sm text-gray-600 hover:text-gray-900 transition-colors duration-300 tracking-wide"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        </div>

        {/* Call to Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true, amount: 0.6 }}
          className="text-center mt-16 md:mt-20 py-12 border-t border-gray-200"
        >
          <h2 className="font-playfair text-3xl md:text-4xl text-gray-900 mb-6">
            Ready to create something beautiful together?
          </h2>
          <Link
            href="/contact"
            className="inline-block bg-gray-900 text-white font-lora text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-gray-700 transition-all duration-300"
          >
            GET IN TOUCH
          </Link>
        </motion.div>
      </div>

      {/* Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true, amount: 0.9 }}
        className="bg-gray-900 text-center py-6 px-6"
      >
        <p className="font-lora text-xs text-gray-400 tracking-widest uppercase">
          © 2025 RACHEL GABRIELSE PHOTOGRAPHY | ALL RIGHTS RESERVED
        </p>
      </motion.div>
    </footer>
  );
}
