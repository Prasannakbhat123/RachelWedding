'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AboutSection() {
    return (
        <div id="about" className="min-h-screen lg:h-screen bg-gray-50 overflow-visible">
            {/* About Section - Responsive height */}
            <section className="min-h-screen lg:h-full pt-20 pb-12 lg:pb-8 px-4 sm:px-6 lg:px-12 xl:px-16">
                <div className="max-w-6xl mx-auto h-full">
                    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 xl:gap-16 h-full">
                        {/* Mobile: Image on Top, PC: Image on Left */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="flex-shrink-0 w-full max-w-xs sm:max-w-sm lg:w-80 xl:w-96 order-1"
                        >
                            <div className="relative mx-auto lg:mx-0">
                                {/* Main portrait image with lazy loading */}
                                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                                    <Image
                                        src="/assets/rgpweb-5.webp"
                                        alt="Rachel Grace Portrait"
                                        fill
                                        className="object-cover"
                                        loading="lazy"
                                        quality={85}
                                        sizes="(max-width: 640px) 320px, (max-width: 1024px) 384px, 400px"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
                                </div>

                                {/* Elegant decorative elements - smaller for compact design */}
                                <div className="absolute -top-2 -right-2 w-12 h-12 border border-gray-300 rounded-full opacity-40 -z-10"></div>
                                <div className="absolute -bottom-2 -left-2 w-10 h-10 bg-gray-200 rounded-full opacity-60 -z-10"></div>

                                {/* Royal corner flourishes - smaller */}
                                <div className="absolute -top-1 -left-1 w-4 h-4 border-l-2 border-t-2 border-gray-400 opacity-50"></div>
                                <div className="absolute -top-1 -right-1 w-4 h-4 border-r-2 border-t-2 border-gray-400 opacity-50"></div>
                                <div className="absolute -bottom-1 -left-1 w-4 h-4 border-l-2 border-b-2 border-gray-400 opacity-50"></div>
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 border-r-2 border-b-2 border-gray-400 opacity-50"></div>
                            </div>
                        </motion.div>

                        {/* Mobile: Content Below, PC: Content on Right */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            className="flex-1 w-full order-2"
                        >
                            <div className="text-center lg:text-left lg:pl-8 xl:pl-12">
                                {/* Main Heading */}
                                <motion.h1
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    className="mb-4"
                                >
                                    <span className="font-playfair text-4xl lg:text-5xl xl:text-6xl font-light text-gray-900 block leading-tight">
                                        I&apos;M RACHEL
                                    </span>
                                </motion.h1>

                                {/* Elegant divider */}
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "4rem" }}
                                    transition={{ duration: 0.8, delay: 0.5 }}
                                    className="h-px bg-gray-400 mx-auto lg:mx-0 mb-4"
                                ></motion.div>

                                {/* Location subtitle */}
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.6 }}
                                    className="font-cormorant italic text-lg lg:text-xl xl:text-2xl text-gray-600 mb-4 leading-relaxed"
                                >
                                    detroit, northern michigan, & chicago wedding photographer
                                </motion.p>

                                {/* Main description */}
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.7 }}
                                    className="font-lora text-base lg:text-lg xl:text-xl text-gray-700 mb-6 leading-relaxed font-light max-w-2xl"
                                >
                                    Celebrating weddings and anniversaries with rich color + intentional storytelling
                                </motion.p>

                                {/* Condensed personal story */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.8 }}
                                    className="text-gray-600 font-lora text-sm lg:text-base xl:text-lg leading-relaxed mb-6 max-w-2xl"
                                >
                                    <p>
                                        My passion for photography began over a decade ago. I blend fine art photography
                                        with documentary storytelling, creating timeless images that preserve your most
                                        precious memories with authenticity and artistry.
                                    </p>
                                </motion.div>

                                <p className="font-lora text-lg md:text-xl text-gray-600 leading-relaxed mb-8 max-w-2xl">
                                    I&apos;m passionate about capturing the authentic moments that tell your unique story.
                                    From intimate elopements to grand celebrations, I believe every couple deserves
                                    photographs that reflect their genuine connection and joy.
                                </p>

                                {/* Buttons Container */}
                                <div className="flex flex-col sm:flex-row gap-4 items-center lg:items-start">
                                    {/* Get to Know Me Button */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.9 }}
                                    >
                                        <button className="btn-outline group">
                                            <span className="group-hover:tracking-wider transition-all duration-300">
                                                GET TO KNOW ME
                                            </span>
                                        </button>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
