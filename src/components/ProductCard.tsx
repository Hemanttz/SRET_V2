'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ProductCardProps {
    title: string;
    description: string;
    image?: string; // Optional for now
    href: string;
    index: number;
}

const ProductCard = ({ title, description, href, index }: ProductCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative"
        >
            <Link href={href}>
                <div className="relative h-full glass rounded-2xl p-6 overflow-hidden transition-all duration-300 group-hover:bg-neutral-800/80 border border-white/10 hover:border-cyan-500/50">
                    {/* Glow effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500"></div>

                    <div className="relative p-6 h-full flex flex-col z-10">
                        <div className="mb-4">
                            <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center mb-4 text-cyan-500 group-hover:scale-110 transition-transform duration-300">
                                {/* Icon component is missing from the original file, adding a placeholder */}
                                <div className="w-6 h-6"></div>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-cyan-500 transition-colors duration-300">
                                {title}
                            </h3>
                            <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                                {description}
                            </p>
                        </div>

                        <div className="mt-auto">
                            <span className="text-cyan-500 text-sm font-semibold flex items-center gap-1 group-hover:translate-x-2 transition-transform duration-300">
                                View Details <ArrowRight className="w-4 h-4" />
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default ProductCard;
