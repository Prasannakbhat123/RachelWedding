'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';

const portfolioItems = [
  {
    label: 'TRAVEL',
    href: '/portfolio/travel',
    imgSrc: '/images/portfolio/travel.webp',
    alt: 'Travel Portfolio',
    imgHeight: 'h-72 md:h-96',
    wrapperClass: '',
    linkClass: 'text-babypink',
  },
  {
    label: 'WEDDING',
    href: '/portfolio/wedding',
    imgSrc: '/images/portfolio/wedding.webp',
    alt: 'Wedding Portfolio',
    imgHeight: 'h-96 md:h-[32rem] xl:h-[36rem]',
    wrapperClass: 'z-10',
    linkClass: 'text-babypink',
  },
  {
    label: 'PORTRAIT',
    href: '/portfolio/portrait',
    imgSrc: '/images/portfolio/portrait.webp',
    alt: 'Portrait Portfolio',
    imgHeight: 'h-72 md:h-96',
    wrapperClass: '',
    linkClass: 'text-babypink',
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="min-h-screen py-16 md:py-24 px-4 bg-white relative z-10 flex flex-col items-center"
    >
      {/* Royal Title */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="font-playfair text-5xl md:text-7xl text-gray-800 mb-12 tracking-wider text-center drop-shadow-lg"
      >
        PORTFOLIO
      </motion.h1>

      {/* Portfolio Centered Row */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 w-full max-w-7xl mx-auto">
        {/* Left - TRAVEL */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col items-center justify-center"
        >
          <div className="flex flex-col justify-center h-full">
            <Link href={portfolioItems[0].href} className="w-full">
              <div
                className={`relative w-full max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto overflow-hidden shadow-2xl border-[2.5px] border-babypink hover:border-babypinkDark transition duration-300 cursor-pointer group ${portfolioItems[0].imgHeight}`}
              >
                <Image
                  src={portfolioItems[0].imgSrc}
                  alt={portfolioItems[0].alt}
                  width={600}
                  height={800}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-400"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 45vw, 35vw"
                  quality={90}
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-babypink via-transparent to-transparent opacity-0 group-hover:opacity-20 transition duration-300"></div>
              </div>
            </Link>
            <div className="mt-6 text-center">
              <h2 className="font-cormorant text-2xl md:text-3xl font-semibold text-gray-900 tracking-wide uppercase mb-1">
                {portfolioItems[0].label}
              </h2>
              <Link
                href={portfolioItems[0].href}
                className={`font-lora text-xs md:text-sm tracking-widest hover:underline underline-offset-4 decoration-babypinkDark ${portfolioItems[0].linkClass}`}
              >
                VIEW HERE
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Center - WEDDING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col items-center"
        >
          <Link href={portfolioItems[1].href} className="w-full">
            <div
              className={`relative w-full max-w-3xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto overflow-hidden shadow-2xl border-[2.5px] border-babypink hover:border-babypinkDark transition duration-300 cursor-pointer group ${portfolioItems[1].imgHeight}`}
            >
              <Image
                src={portfolioItems[1].imgSrc}
                alt={portfolioItems[1].alt}
                width={800}
                height={1200}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-400"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                quality={95}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-babypink via-transparent to-transparent opacity-0 group-hover:opacity-20 transition duration-300"></div>
            </div>
          </Link>
          <div className="mt-6 text-center">
            <h2 className="font-cormorant text-2xl md:text-3xl font-semibold text-gray-900 tracking-wide uppercase mb-1">
              {portfolioItems[1].label}
            </h2>
            <Link
              href={portfolioItems[1].href}
              className={`font-lora text-xs md:text-sm tracking-widest hover:underline underline-offset-4 decoration-babypinkDark ${portfolioItems[1].linkClass}`}
            >
              VIEW HERE
            </Link>
          </div>
        </motion.div>

        {/* Right - PORTRAIT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex flex-col items-center justify-center"
        >
          <div className="flex flex-col justify-center h-full">
            <Link href={portfolioItems[2].href} className="w-full">
              <div
                className={`relative w-full max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto overflow-hidden shadow-2xl border-[2.5px] border-babypink hover:border-babypinkDark transition duration-300 cursor-pointer group ${portfolioItems[2].imgHeight}`}
              >
                <Image
                  src={portfolioItems[2].imgSrc}
                  alt={portfolioItems[2].alt}
                  width={600}
                  height={800}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-400"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 45vw, 35vw"
                  quality={90}
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-babypink via-transparent to-transparent opacity-0 group-hover:opacity-20 transition duration-300"></div>
              </div>
            </Link>
            <div className="mt-6 text-center">
              <h2 className="font-cormorant text-2xl md:text-3xl font-semibold text-gray-900 tracking-wide uppercase mb-1">
                {portfolioItems[2].label}
              </h2>
              <Link
                href={portfolioItems[2].href}
                className={`font-lora text-xs md:text-sm tracking-widest hover:underline underline-offset-4 decoration-babypinkDark ${portfolioItems[2].linkClass}`}
              >
                VIEW HERE
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Elegant Baby Pink Divider */}
      <div className="w-20 h-px bg-gradient-to-r from-babypink via-gray-200 to-babypink mx-auto my-14 opacity-60" />

      {/* Signature */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.8 }}
        className="fixed bottom-6 right-6 w-10 h-10 border-2 border-babypink rounded-full flex items-center justify-center bg-white/80 backdrop-blur"
      >
        <span className="font-cormorant italic text-lg text-babypink">RG</span>
      </motion.div>

      {/* Baby Pink Utility Classes */}
      <style jsx global>{`
        .text-babypink { color: #f8d9e3; }
        .border-babypink { border-color: #f8d9e3; }
        .border-babypinkDark { border-color: #eebacf; }
        .from-babypink { --tw-gradient-from: #f8d9e3; }
        .to-babypink { --tw-gradient-to: #f8d9e3; }
        .decoration-babypinkDark { text-decoration-color: #eebacf; }
        .bg-babypink { background-color: #f8d9e3; }
      `}</style>
    </section>
  );
}
