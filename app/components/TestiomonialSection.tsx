'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function TestimonialSection() {
  return (
    <section id="testimonials" className="bg-[#191919] w-full h-screen max-h-screen flex flex-col md:flex-row items-center md:items-stretch justify-center md:justify-between px-6 md:px-20 py-12 relative overflow-hidden">
      {/* Text Column */}
      <div className="flex-1 flex flex-col justify-center max-w-2xl w-full text-white z-10 md:pr-12">
        {/* "Kind Words" */}
        <span className="uppercase tracking-widest text-sm text-[#e1e1e1] mb-6 font-lora opacity-80">Kind Words</span>
        {/* Big Quotation */}
        <div className="relative">
          {/* Big quotation mark */}
          <span
            className="font-playfair absolute -top-14 -left-14 text-[140px] lg:text-[240px] leading-none text-white/5 font-bold select-none pointer-events-none hidden md:block"
            aria-hidden="true"
          >“</span>
          {/* Main Quote */}
          <blockquote className="relative text-2xl md:text-3xl font-playfair italic text-white leading-snug mb-7 z-10">
            “<span className="italic font-normal">Every once in a while</span> there comes<br />
            someone who is <span className="italic font-semibold">incredibly gifted</span>.”
          </blockquote>
        </div>
        {/* Description */}
        <p className="font-inter text-base md:text-lg text-[#d1d1d1] mb-7 leading-relaxed max-w-xl">
          And, if that person uses those gifts to bring out the very best in others, we are all blessed. Rachel is that someone. She reaches in and captures the carefree, true personality of everyone she photographs.
          She celebrates uniqueness, creativity, and being real. Rachel is a faithful ambassador who shows us all what true joy and beauty really are. Simply. Amazing.
        </p>
        {/* Author and Arrow */}
        <div className="flex items-center gap-8">
          <span className="font-lora italic text-[#f8d9e3] text-base">— Beth</span>
          <a href="#next" className="group flex items-center text-sm uppercase tracking-[0.14em] text-[#cccccc] hover:text-[#f8d9e3] transition">
            View Next
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
      
      {/* Image Column */}
      <div className="flex-1 flex items-center justify-center w-full h-[420px] md:h-full mt-10 md:mt-0 relative">
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.7 }}
          className="relative w-full max-w-xl h-full aspect-[3/4] md:aspect-auto overflow-hidden"
        >
          <Image
            src="/images/staircase-wedding.webp" // <-- Replace with your image
            alt="Bride and groom walking up elegant staircase"
            fill
            className="object-cover"
            quality={80}
            loading="lazy"
            sizes="(max-width: 768px) 90vw, 40vw"
            placeholder="blur"
            blurDataURL="/images/placeholder-blur.jpg" // Optional: assure a valid low-res blur
            priority={false}
            style={{
              objectPosition: 'center'
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
