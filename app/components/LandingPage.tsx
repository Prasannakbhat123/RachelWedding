'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Navbar from './Navbar';

export default function LandingPage() {
    return (
        <section id="home" className="relative h-screen bg-white overflow-hidden">
            <Navbar />

            <div className="flex flex-col lg:flex-row h-screen pt-16 lg:pt-20">
                {/* Text Content - Desktop: Left, Mobile: Below images */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-12 xl:px-16 py-8 lg:py-0 order-2 lg:order-1"
                >
                    <div className="max-w-lg w-full text-center lg:text-left">
                        <motion.h1
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="mb-6"
                        >
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="font-cormorant italic text-3xl lg:text-4xl text-gray-600 block mb-2"
                            >
                                fine art
                            </motion.span>
                            <motion.span
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                className="font-playfair text-5xl lg:text-6xl font-light text-gray-900 block leading-tight mb-1"
                            >
                                WEDDING
                            </motion.span>
                            <motion.span
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                                className="font-playfair text-5xl lg:text-6xl font-light text-gray-900 block leading-tight mb-3"
                            >
                                PHOTOGRAPHY
                            </motion.span>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                className="flex items-center justify-center lg:justify-start space-x-2 mb-1"
                            >
                                <span className="font-cormorant italic text-2xl text-gray-600">in</span>
                                <span className="font-playfair text-3xl lg:text-4xl font-light text-gray-900">MICHIGAN</span>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.8 }}
                                className="flex items-center justify-center lg:justify-start space-x-2"
                            >
                                <span className="font-inter text-xl font-light text-gray-600">&</span>
                                <span className="font-cormorant italic text-2xl text-gray-600">beyond</span>
                            </motion.div>
                        </motion.h1>

                        {/* Elegant divider */}
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "5rem" }}
                            transition={{ duration: 0.8, delay: 0.9 }}
                            className="h-px bg-gray-300 mx-auto lg:mx-0 mb-6"
                        ></motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 1.0 }}
                            className="font-lora text-base text-gray-600 mb-8 leading-relaxed"
                        >
                            Creating timeless art and preserving your most precious memories with elegance and authenticity since 2011.
                        </motion.p>

                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 1.1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-outline group"
                        >
                            <span className="group-hover:tracking-wider transition-all duration-300">EXPLORE PORTFOLIO</span>
                        </motion.button>
                    </div>
                </motion.div>

                {/* Images - Desktop: Right, Mobile: Top */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 lg:py-0 order-1 lg:order-2"
                >
                    <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg h-80 sm:h-96 lg:h-[32rem]">

                        {/* Main Centerpiece Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 sm:w-56 lg:w-72 h-64 sm:h-72 lg:h-96 z-30"
                        >
                            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/home/hero-1.webp"
                                    alt="Elegant wedding photography"
                                    fill
                                    className="object-cover"
                                    priority
                                    quality={85}
                                    sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 288px"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent"></div>
                            </div>
                            <div className="absolute -inset-2 border-2 border-gray-200 rounded-2xl"></div>
                        </motion.div>

                        {/* Top Left Accent */}
                        <motion.div
                            initial={{ opacity: 0, x: -30, y: -30 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            className="absolute top-2 sm:top-4 lg:top-8 left-0 sm:left-2 lg:left-4 w-28 sm:w-32 lg:w-40 xl:w-44 h-32 sm:h-36 lg:h-44 xl:h-48 z-20"
                        >
                            <div className="relative w-full h-full rounded-xl overflow-hidden shadow-xl border-2 border-white">
                                <Image
                                    src="/images/home/hero-2.webp"
                                    alt="Wedding portrait detail"
                                    fill
                                    className="object-cover"
                                    loading="lazy"
                                    quality={80}
                                    sizes="(max-width: 640px) 112px, (max-width: 1024px) 128px, 176px"
                                />
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-full h-full bg-gray-200 rounded-xl opacity-20 -z-10"></div>
                        </motion.div>

                        {/* Bottom Right Accent */}
                        <motion.div
                            initial={{ opacity: 0, x: 30, y: 30 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.9 }}
                            className="absolute bottom-2 sm:bottom-4 lg:bottom-8 right-0 sm:right-2 lg:right-4 w-30 sm:w-36 lg:w-44 xl:w-48 h-36 sm:h-40 lg:h-52 xl:h-56 z-20"
                        >
                            <div className="relative w-full h-full rounded-xl overflow-hidden shadow-xl border-2 border-white">
                                <Image
                                    src="/images/home/hero-3.webp"
                                    alt="Bride elegance"
                                    fill
                                    className="object-cover"
                                    loading="lazy"
                                    quality={80}
                                    sizes="(max-width: 640px) 120px, (max-width: 1024px) 144px, 192px"
                                />
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-full h-full bg-gray-200 rounded-xl opacity-20 -z-10"></div>
                        </motion.div>

                        {/* Geometric Elements */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 0.4, scale: 1 }}
                            transition={{ duration: 0.6, delay: 1.1 }}
                            className="absolute top-1/4 right-4 sm:right-8 lg:right-12 w-12 sm:w-16 lg:w-20 h-12 sm:h-16 lg:h-20 border-2 border-gray-300 rounded-full z-10"
                        ></motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 0.3, scale: 1 }}
                            transition={{ duration: 0.6, delay: 1.2 }}
                            className="absolute bottom-1/4 left-4 sm:left-8 lg:left-12 w-10 sm:w-12 lg:w-16 h-10 sm:h-12 lg:h-16 border border-gray-300 rounded-full z-10"
                        ></motion.div>

                        {/* Line Accents */}
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "1.5rem" }}
                            transition={{ duration: 0.8, delay: 1.3 }}
                            className="absolute top-1/3 left-0 sm:w-8 lg:w-12 h-px bg-gradient-to-r from-gray-400 to-transparent opacity-60"
                        ></motion.div>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "1.5rem" }}
                            transition={{ duration: 0.8, delay: 1.4 }}
                            className="absolute bottom-1/3 right-0 sm:w-8 lg:w-12 h-px bg-gradient-to-l from-gray-400 to-transparent opacity-60"
                        ></motion.div>

                        {/* Corner Flourishes */}
                        <div className="absolute top-1 left-1 w-4 h-4 border-l-2 border-t-2 border-gray-300 opacity-50"></div>
                        <div className="absolute top-1 right-1 w-4 h-4 border-r-2 border-t-2 border-gray-300 opacity-50"></div>
                        <div className="absolute bottom-1 left-1 w-4 h-4 border-l-2 border-b-2 border-gray-300 opacity-50"></div>
                        <div className="absolute bottom-1 right-1 w-4 h-4 border-r-2 border-b-2 border-gray-300 opacity-50"></div>

                        {/* Background Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-transparent to-gray-100 opacity-30 rounded-3xl -z-20"></div>
                    </div>
                </motion.div>
            </div>

            {/* Signature element */}
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 w-8 sm:w-10 h-8 sm:h-10 border border-gray-300 rounded-full flex items-center justify-center bg-white/80 backdrop-blur-sm"
            >
                <span className="font-cormorant italic text-xs sm:text-sm text-gray-700">RG</span>
            </motion.div>
        </section>
    );
}
