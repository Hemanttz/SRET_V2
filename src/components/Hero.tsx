'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const heroSlides = [
    {
        id: 1,
        image: '/assets/Slideshow-2_Treated-scaled-1_tzft2x.jpg',
        title: 'Premium Tube Mill Technology',
        subtitle: 'Engineering the Future of Manufacturing'
    },
    {
        id: 2,
        image: '/assets/XFJ350F_abfkif.jpg',
        title: 'Advanced Heavy Duty Mills',
        subtitle: 'High Precision XFJ350F Series'
    },
    {
        id: 3,
        image: '/assets/fl32n_l0vlrb.jpg',
        title: 'Flying Cut-Off Systems',
        subtitle: 'Speed and Accuracy Combined'
    },
    {
        id: 4,
        image: '/assets/fl31_vxyw1a.jpg',
        title: 'Precision Slitting Lines',
        subtitle: 'Optimized Coil Processing'
    }
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    };

    // Auto-advance slider
    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen w-full flex flex-col justify-end pb-20 overflow-hidden bg-black">
            {/* Background Image Slider */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 z-0 select-none"
                >
                    <Image
                        src={heroSlides[currentSlide].image}
                        alt={heroSlides[currentSlide].title}
                        fill
                        priority
                        className="object-cover object-center w-full h-full"
                        quality={90}
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-end md:items-center justify-between">
                {/* Left Content */}
                <div className="w-full md:w-2/3 text-left">
                    <motion.div
                        key={`text-${currentSlide}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 className="text-cyan-400 font-semibold tracking-widest uppercase mb-2 text-xs md:text-sm drop-shadow-md">
                            {heroSlides[currentSlide].title}
                        </h2>
                        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4 leading-tight drop-shadow-2xl max-w-3xl">
                            {heroSlides[currentSlide].subtitle}
                        </h1>
                        <p className="mt-2 max-w-xl text-lg text-gray-200 mb-8 drop-shadow-lg">
                            Leading ERW tube mill manufacturer since 1989. Delivering custom, high-precision equipment derived from 30+ years of expertise.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-start">
                            <Link href="/products" className="px-8 py-4 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30">
                                Explore Products
                            </Link>
                            <Link href="/contact" className="px-8 py-4 bg-transparent border border-white/20 hover:bg-white/10 text-white font-bold rounded-full transition-all duration-300 backdrop-blur-sm">
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side Small Slider / Navigation */}
                <div className="hidden md:flex flex-col gap-4 w-1/3 items-end z-30 pointer-events-auto">
                    <div className="bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10">
                        <h3 className="text-white text-sm font-semibold mb-3">Next Slide</h3>
                        <div className="relative w-48 h-28 rounded-lg overflow-hidden cursor-pointer group border border-white/20 hover:border-cyan-400 transition-colors" onClick={nextSlide}>
                            <Image
                                src={heroSlides[(currentSlide + 1) % heroSlides.length].image}
                                alt="Next slide"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <ChevronRight className="text-white w-8 h-8" />
                            </div>
                        </div>
                        <div className="flex justify-between items-center mt-3">
                            <button onClick={prevSlide} className="p-2 rounded-full hover:bg-white/10 text-white transition-colors">
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <div className="flex gap-2">
                                {heroSlides.map((_, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => setCurrentSlide(idx)}
                                        className={`w-2 h-2 rounded-full cursor-pointer transition-all ${currentSlide === idx ? 'bg-cyan-400 w-4' : 'bg-white/50 hover:bg-white'}`}
                                    />
                                ))}
                            </div>
                            <button onClick={nextSlide} className="p-2 rounded-full hover:bg-white/10 text-white transition-colors">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
