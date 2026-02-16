
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Youtube, Mail, Phone, MapPin, Pin, User } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-background text-foreground border-t border-white/10 dark:border-white/10 pt-16 pb-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div>
                        <Link href="/" className="inline-block mb-6">
                            <div className="relative w-48 h-20">
                                <Image
                                    src="https://res.cloudinary.com/dstwrqoog/image/upload/v1771171256/Logo-removebg-preview_2_nrq5sv.png"
                                    alt="SRET Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </Link>
                        <p className="text-foreground/70 mb-6 leading-relaxed">
                            Engineering excellence in tube mill manufacturing. Delivering precision, durability, and innovation since 1989.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://x.com/SretTech2023" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors"><Twitter size={20} /></a>
                            <a href="https://www.youtube.com/@SretTech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors"><Youtube size={20} /></a>
                            <a href="https://www.facebook.com/profile.php?id=61566163796712" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors"><Facebook size={20} /></a>
                            <a href="https://in.pinterest.com/srettech/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors"><Pin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link href="/about" className="text-foreground/70 hover:text-cyan-500 transition-colors">About Us</Link></li>
                            <li><Link href="/products" className="text-foreground/70 hover:text-cyan-500 transition-colors">Products</Link></li>
                            <li><Link href="/services" className="text-foreground/70 hover:text-cyan-500 transition-colors">Services</Link></li>
                            <li><Link href="/contact" className="text-foreground/70 hover:text-cyan-500 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-6">
                            <Link href="/products" className="hover:text-cyan-500 transition-colors">Our Products</Link>
                        </h3>
                        <ul className="space-y-4">
                            <li><Link href="/products" className="text-foreground/70 hover:text-cyan-500 transition-colors">Tube Mills</Link></li>
                            <li><Link href="/products" className="text-foreground/70 hover:text-cyan-500 transition-colors">Cold Saws</Link></li>
                            <li><Link href="/products" className="text-foreground/70 hover:text-cyan-500 transition-colors">Accumulators</Link></li>
                            <li><Link href="/products" className="text-foreground/70 hover:text-cyan-500 transition-colors">Roll Tooling</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-6">
                            <Link href="/contact" className="hover:text-cyan-500 transition-colors">Contact Us</Link>
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-foreground/70">
                                <User className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-1" />
                                <div>
                                    <p className="font-medium text-foreground">Raghav Marodia</p>
                                    <p className="text-sm">Country head (India & Middle East)</p>
                                </div>
                            </li>
                            <li className="flex items-start space-x-3 text-foreground/70">
                                <MapPin className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-1" />
                                <span>Delhi, India</span>
                            </li>
                            <li className="flex items-center space-x-3 text-foreground/70">
                                <Phone className="w-5 h-5 text-cyan-500 flex-shrink-0" />
                                <span>+91-9910199665</span>
                            </li>
                            <li className="flex items-center space-x-3 text-foreground/70">
                                <Mail className="w-5 h-5 text-cyan-500 flex-shrink-0" />
                                <span>info@sret.tech.in</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-foreground/50 text-sm mb-4 md:mb-0">
                        &copy; {new Date().getFullYear()} SRET Equipment Technology. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 sm:mt-0">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
