'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <button
                            onClick={() => scrollToSection('home')}
                            className="flex items-center space-x-3"
                        >
                            <Image
                                src="/assets/RG_Monogram_BLACK-150x150.png"
                                alt="Rachel Grace Logo"
                                width={32}
                                height={32}
                                className="object-contain"
                            />
                            <div className="font-cormorant text-lg md:text-xl font-light tracking-wide text-gray-900">
                                Rachel Grace
                            </div>
                        </button>

                        {/* Desktop Menu - Show on desktop screens only */}
                        <div className="hidden xl:flex items-center space-x-8">
                            <button
                                onClick={() => scrollToSection('home')}
                                className="font-montserrat text-sm tracking-[0.2em] uppercase text-gray-700 hover:text-gray-900 transition-colors"
                            >
                                Home
                            </button>
                            <button
                                onClick={() => scrollToSection('portfolio')}
                                className="font-montserrat text-sm tracking-[0.2em] uppercase text-gray-700 hover:text-gray-900 transition-colors"
                            >
                                Portfolio
                            </button>
                            <button
                                onClick={() => scrollToSection('about')}
                                className="font-montserrat text-sm tracking-[0.2em] uppercase text-gray-700 hover:text-gray-900 transition-colors"
                            >
                                About
                            </button>
                            <button
                                onClick={() => scrollToSection('testimonials')}
                                className="font-montserrat text-sm tracking-[0.2em] uppercase text-gray-700 hover:text-gray-900 transition-colors"
                            >
                                Testimonials
                            </button>
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="font-montserrat text-sm tracking-[0.2em] uppercase text-gray-700 hover:text-gray-900 transition-colors"
                            >
                                Contact
                            </button>
                        </div>

                        {/* Mobile Menu Button - Show only on smaller screens */}
                        <button
                            className="xl:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1 relative z-50"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <span className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                            <span className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Sidebar */}
            <div className={`fixed inset-0 z-40 xl:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/50"
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>

                {/* Sidebar */}
                <div className={`absolute right-0 top-0 h-full w-72 sm:w-80 bg-white text-gray-900 shadow-2xl transform transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="flex flex-col h-full pt-20 px-6 sm:px-8">
                        {/* Mobile Menu Links */}
                        <div className="flex flex-col space-y-6 mt-8">
                            <button
                                onClick={() => scrollToSection('home')}
                                className="font-playfair text-xl sm:text-2xl text-gray-900 hover:text-gray-600 transition-colors text-left"
                            >
                                Home
                            </button>
                            <button
                                onClick={() => scrollToSection('portfolio')}
                                className="font-playfair text-xl sm:text-2xl text-gray-900 hover:text-gray-600 transition-colors text-left"
                            >
                                Portfolio
                            </button>
                            <button
                                onClick={() => scrollToSection('about')}
                                className="font-playfair text-xl sm:text-2xl text-gray-900 hover:text-gray-600 transition-colors text-left"
                            >
                                About
                            </button>
                            <button
                                onClick={() => scrollToSection('testimonials')}
                                className="font-playfair text-xl sm:text-2xl text-gray-900 hover:text-gray-600 transition-colors text-left"
                            >
                                Testimonials
                            </button>
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="font-playfair text-xl sm:text-2xl text-gray-900 hover:text-gray-600 transition-colors text-left"
                            >
                                Contact
                            </button>
                        </div>

                        {/* Mobile Menu Footer */}
                        <div className="mt-auto pb-8">
                            <div className="w-16 h-px bg-gray-300 mb-4"></div>
                            <p className="font-lora text-sm text-gray-600 italic">
                                Fine art wedding photography
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
