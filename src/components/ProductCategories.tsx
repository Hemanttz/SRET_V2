'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { productCategories } from '@/data/products';

const ProductCategories = () => {
    return (
        <section className="py-20 bg-background transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-foreground mb-4"
                    >
                        Browse Our Products
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="h-1 w-24 bg-cyan-500 mx-auto rounded-full"
                    />
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 text-foreground/70 max-w-3xl mx-auto"
                    >
                        What Does ERW Tube Mill Line Mean? ERW (Electric Resistance Welded) tube mill line is a continuous production system that manufactures welded steel pipes/tubes by forming and longitudinally welding coiled steel strips through high-frequency electric resistance welding.
                        <br /><br />
                        Our customers produce pipe & tubes, we supply the equipment and machinery.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {productCategories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-card glass border border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 group flex flex-col h-full"
                        >
                            <div className="relative h-56 w-full overflow-hidden">
                                <Image
                                    src={category.image}
                                    alt={category.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-cyan-500 transition-colors">
                                    {category.title}
                                </h3>
                                <p className="text-foreground/70 text-sm leading-relaxed mb-6 flex-grow line-clamp-4">
                                    {category.description}
                                </p>

                                <Link
                                    href={`/products/${category.id}`}
                                    className="inline-flex items-center text-cyan-600 dark:text-cyan-400 font-semibold text-sm group-hover:translate-x-2 transition-transform mt-auto"
                                >
                                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductCategories;
