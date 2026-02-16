'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductData {
    id: string;
    title: string;
    description: string;
    image: string;
    longDescription: string;
    features: string[];
}

interface ProductDetailTemplateProps {
    product: ProductData;
}

const ProductDetailTemplate = ({ product }: ProductDetailTemplateProps) => {
    return (
        <main className="min-h-screen bg-background text-foreground pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link
                    href="/#products"
                    className="inline-flex items-center text-foreground/60 hover:text-cyan-500 transition-colors mb-8 group"
                >
                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Products
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Image Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="relative h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                    >
                        <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </motion.div>

                    {/* Content Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                            {product.title}
                        </h1>
                        <div className="h-1 w-24 bg-cyan-500 rounded-full mb-8" />

                        <div className="prose dark:prose-invert max-w-none text-foreground/80 text-lg leading-relaxed mb-8 whitespace-pre-line">
                            {product.longDescription}
                        </div>

                        <div className="bg-card glass p-8 rounded-xl border border-border hover:border-cyan-500/30 transition-colors">
                            <h3 className="text-xl font-semibold mb-4 text-foreground">Key Features</h3>
                            <ul className="space-y-3">
                                {product.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start text-foreground/70">
                                        <CheckCircle className="w-5 h-5 text-cyan-500 mr-3 flex-shrink-0 mt-0.5" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-10">
                            <Link
                                href="/contact"
                                className="inline-block px-8 py-4 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-cyan-500/20 transform hover:-translate-y-1"
                            >
                                Request Specifications
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
};

export default ProductDetailTemplate;
