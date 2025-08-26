'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function FeaturedGallery() {
  return (
    <section className="relative w-full min-h-screen bg-gray-100">
      {/* Main Container */}
      <div className="relative w-full min-h-screen flex flex-col lg:flex-row">

        {/* Image Section */}
        <div className="relative w-full lg:w-3/4 h-[60vh] sm:h-[70vh] lg:h-screen overflow-hidden">
          <Image
            src="/images/white-sands-session.webp"
            alt="Natasha and Adam at White Sands"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 75vw"
            className="object-cover object-center"
            quality={90}
          />
          {/* Overlay for mobile readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30 lg:bg-transparent"></div>
        </div>

        {/* Content Card */}
        <div className="relative lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:w-1/3 xl:w-1/4 bg-white flex items-center justify-center p-6 sm:p-8 lg:p-12">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.7 }}
            className="w-full max-w-sm lg:max-w-none"
          >
            {/* Title Section */}
            <div className="mb-6 lg:mb-8">
              <h2 className="font-playfair text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-gray-900 tracking-wide mb-3 lg:mb-4 uppercase leading-tight">
                NATASHA<br className="hidden lg:block" />
                <span className="lg:block">&amp; ADAM</span>
              </h2>
              <p className="font-lora text-sm sm:text-base lg:text-lg text-gray-600 italic leading-relaxed">
                ANNIVERSARY SESSION
              </p>
              <p className="font-lora text-xs sm:text-sm lg:text-base text-gray-500 mt-1 lg:mt-2 not-italic uppercase tracking-wide">
                White Sands National Monument, New Mexico
              </p>
            </div>

            {/* Divider */}
            <div className="border-b-2 lg:border-b-3 border-gray-900 w-16 lg:w-24 mb-6 lg:mb-8" />

            {/* Call to Action */}
            <Link
              href="/gallery/natasha-adam"
              className="inline-flex items-center font-lora text-sm lg:text-base uppercase tracking-[0.15em] text-gray-700 hover:text-gray-900 transition-colors duration-300 group"
            >
              <span>VISIT GALLERY</span>
              <span className="ml-2 group-hover:ml-3 transition-all duration-300">&mdash;</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
