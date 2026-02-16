import Image from 'next/image';
import { Check } from 'lucide-react';

export const metadata = {
    title: 'Services | SRET Equipment Technology',
    description: 'Our commitment to technical support, maintenance, and customer success.',
};

export default function ServicesPage() {
    return (
        <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                    Our <span className="text-cyan-600 dark:text-cyan-400">Services</span>
                </h1>
                <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
                    Beyond manufacturing, we provide comprehensive lifecycle support to ensure your equipment operates at peak efficiency.
                </p>
            </div>

            {/* Intro Section */}
            <div className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
                <div className="md:col-span-1 relative h-[300px] w-full rounded-2xl overflow-hidden glass flex items-center justify-center bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10">
                    {/* Placeholder for the Service Cycle Diagram */}
                    <div className="text-center p-6">
                        <div className="w-40 h-40 mx-auto rounded-full border-4 border-cyan-500/30 flex items-center justify-center mb-4 relative">
                            <span className="font-bold text-xl text-cyan-600 dark:text-cyan-400">SERVICE</span>
                            <div className="absolute inset-0 border-t-4 border-yellow-400 rounded-full animate-spin-slow opacity-50"></div>
                        </div>
                        <p className="text-sm text-foreground/60 italic">Service Cycle Diagram</p>
                    </div>
                </div>
                <div className="md:col-span-2 space-y-6">
                    <h2 className="text-2xl font-bold text-foreground text-cyan-600 dark:text-cyan-400">
                        Customer oriented service culture for maximization of your performance
                    </h2>
                    <p className="text-foreground/80 leading-relaxed text-lg">
                        Upon the request of customers, SRET offers comprehensive services before, during and after sale, that reach far beyond just the sale of equipment. Customer service and customer satisfaction always come to the absolute priority. At SRET, our focus is on solving customer problems and addressing customer needs in unique and cost-effective ways. Whether it is troubleshooting an existing process, operator training, spare part replacement, or machine upgrading to optimize your existing mill, the experienced team of engineers and technicians at SRET are available to assist with your service needs. SRET provides economical and high quality service solutions in order to help clients Operate, Advance and Enhance their production.
                    </p>
                </div>
            </div>

            {/* Detailed Services */}
            <div className="space-y-20 mb-20">
                {/* Operation */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-foreground mb-2">Operation</h2>
                        <p className="text-lg font-medium text-cyan-600 dark:text-cyan-400">Start Up, Spare Parts, On Site Support, Inspection, Preventive Maintenance, Repair</p>
                        <p className="text-foreground/80 leading-relaxed">
                            No matter how good we make our equipment, we can not keep them from needing replacement for consumable parts from time to time. We understand how important it is to keep your production in good operation. Our mission is to provide you the highest quality components available. These components meet or exceed the performance of original parts, while at significant cost saving.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground/80">Increase reliability and performance with high quality replacement parts</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground/80">Improve your products’ quality and equipment life time</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground/80">Ensure delivery lead time shortest possible</span>
                            </li>
                        </ul>
                    </div>
                    <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10 lg:order-last">
                        <Image
                            src="https://www.sret-tech.com/wp-content/uploads/2025/10/ERW-Tube-Mill9.jpg"
                            alt="Complete Tube Mill Operation"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Advancement */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10 lg:order-first order-last">
                        <Image
                            src="https://www.sret-tech.com/wp-content/uploads/2025/10/Cold-Saw-Flying-Cutoff-2.jpg"
                            alt="Advanced Flying Cutoff Saw"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-foreground mb-2">Advancement</h2>
                        <p className="text-lg font-medium text-cyan-600 dark:text-cyan-400">Retrofit, Refurbishment, Extension, Electrical Control Upgrade</p>
                        <p className="text-foreground/80 leading-relaxed">
                            For existing mill installations, SRET application engineers can review the current equipment and determine practical solutions for equipment retrofits or complete upgrading, to improve throughput, and production reliability. As an experienced tube mill equipment designer, SRET provides you with tailor-made upgrade and modernization services to bring your production to a higher level.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground/80">Customized solutions to meet the various requirements</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground/80">Reduced mill production downtime</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground/80">Latest advanced technologies</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Enhancement */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-foreground mb-2">Enhancement</h2>
                        <p className="text-lg font-medium text-cyan-600 dark:text-cyan-400">Feasibilities Studies, Training, Engineering Consulting, Performance Studies</p>
                        <p className="text-foreground/80 leading-relaxed">
                            SRET provides on-demand resources to support clients’ decision making process. We offer consulting services for feasibilities studies, engineering design input, and performance studies. Keep in mind that with hundreds of our equipment installations in everyday’s operation worldwide, SRET understand your business needs.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground/80">Speed up a sound decision making with in-depth industrial know-how</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground/80">Work closely with customers in a strategic collaborative manner</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground/80">Reduce future operational and maintenance costs</span>
                            </li>
                        </ul>
                    </div>
                    <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10 lg:order-last">
                        <Image
                            src="https://www.sret-tech.com/wp-content/uploads/2024/02/protop-scaled.jpg"
                            alt="Engineering Consulting and Enhancement"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {[
                    {
                        title: 'Installation & Commissioning',
                        desc: 'Our expert engineers oversee the entire installation process, ensuring your tube mill is set up correctly and calibrated for optimal performance from day one.',
                    },
                    {
                        title: 'Technical Training',
                        desc: 'We offer extensive training programs for your operators and maintenance staff, empowering your team to manage the equipment effectively.',
                    },
                    {
                        title: 'Spare Parts Supply',
                        desc: 'We maintain a robust inventory of critical spare parts to minimize downtime. Quick dispatch ensures your production lines keep running.',
                    },
                    {
                        title: 'Maintenance & Upgrades',
                        desc: 'Regular maintenance checks and software/hardware upgrades to keep your machinery up-to-date with the latest technological advancements.',
                    },
                ].map((service, idx) => (
                    <div key={idx} className="glass p-8 rounded-2xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors border border-neutral-200 dark:border-white/10 shadow-sm">
                        <h3 className="text-2xl font-bold text-foreground mb-4">{service.title}</h3>
                        <p className="text-foreground/70 leading-relaxed">{service.desc}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}
