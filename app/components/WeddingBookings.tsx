'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function WeddingBookings() {
  return (
    <section className="bg-[#1a1a1a] min-h-screen flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 md:py-20">
      {/* Left Content */}
      <div className="flex-1 max-w-xl lg:max-w-2xl w-full text-white order-2 lg:order-1 mt-8 lg:mt-0 lg:pr-8 xl:pr-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, amount: 0.7 }}
          className="mb-6 sm:mb-8"
        >
          <p className="font-lora text-xs sm:text-sm md:text-base tracking-[0.2em] text-gray-300 uppercase mb-3 sm:mb-4">
            NOW ACCEPTING
          </p>
          <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white mb-1 sm:mb-2 leading-none">
            2026
          </h1>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-wide">
            WEDDINGS
          </h2>
        </motion.div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true, amount: 0.7 }}
          className="mb-6 sm:mb-8"
        >
          <blockquote className="font-lora text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed mb-4 sm:mb-6 max-w-lg">
            &ldquo;BOOK HER NOW! No second guessing! She is by far the BEST! Rachel was so easy to work with and made our photos so special for us!&rdquo;
          </blockquote>
          <p className="font-lora text-xs sm:text-sm md:text-base text-gray-400 italic">
            &ndash; Brandon & Libby
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true, amount: 0.7 }}
        >
          <Link
            href="/contact"
            className="inline-block border-2 border-white text-white font-lora text-xs sm:text-sm md:text-base tracking-[0.15em] uppercase px-6 sm:px-8 md:px-12 py-2 sm:py-3 md:py-4 hover:bg-white hover:text-black transition-all duration-300 group"
          >
            <span className="group-hover:tracking-wider transition-all duration-300">
              LET&apos;S CONNECT
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Right Image */}
      <div className="flex-1 flex items-center justify-center w-full order-1 lg:order-2 max-h-[50vh] sm:max-h-[60vh] lg:max-h-[80vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.5 }}
          className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden shadow-2xl"
        >
          <Image
            src="/images/wedding-party-stairs.webp"
            alt="Wedding party on brick building stairs"
            fill
            className="object-cover object-center grayscale"
            priority={false}
            loading="lazy"
            quality={85}
            sizes="(max-width: 640px) 300px, (max-width: 768px) 400px, (max-width: 1024px) 500px, 600px"
          />
          {/* Optional subtle overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60"></div>
        </motion.div>
      </div>
    </section>
  );
}
