import Image from 'next/image';
import { CheckCircle, ShieldCheck, Network, Cpu, Globe } from 'lucide-react';

export const metadata = {
    title: 'About Us | SRET Equipment Technology',
    description: 'Learn about SRET, China\'s leading ERW tube mill manufacturer since 1989.',
};

export default function AboutPage() {
    return (
        <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="max-w-4xl mx-auto text-center mb-20">
                <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                    About <span className="text-cyan-600 dark:text-cyan-400">SRET</span>
                </h1>
                <p className="text-xl text-foreground/80">
                    Innovating the Tube Mill Industry Since 1989
                </p>
            </div>

            {/* Content Content */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                <div className="space-y-6 text-foreground/80 leading-relaxed text-lg">
                    <p>
                        <strong className="text-foreground">SRET Equipment Technology Co., Ltd.</strong> is one of China‘s premier manufacturers specializing in ERW tube mill lines. Founded in 1989, we have spent over three decades perfecting the art and science of tube manufacturing equipment.
                    </p>
                    <p>
                        Located in Shenyang, a hub of industrial innovation, our facility spans advanced research centers and precision machining workshops. We are dedicated to providing global customers with high-quality, customized, and reliable mechanical equipment.
                    </p>
                    <p>
                        Our portfolio includes everything from Entry Sections to Form-Sizing units and computer-controlled Flying Saws. We pride ourselves on our robust R&D capabilities, ensuring that every machine we deliver meets the rigorous demands of modern industry.
                    </p>
                </div>
                <div className="relative h-[500px] rounded-2xl overflow-hidden glass border border-white/10 bg-neutral-900 flex items-center justify-center">
                    <Image
                        src="https://www.sret-tech.com/wp-content/uploads/2025/09/About-us-1-3-300x220.jpg"
                        alt="About SRET"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Why Choose Us */}
            <div className="max-w-4xl mx-auto mb-20">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Why Choose Us</h2>
                    <div className="w-24 h-1 bg-cyan-500 mx-auto rounded-full" />
                </div>

                <div className="p-8 md:p-12 rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#f5f5f5] dark:bg-neutral-900/50 shadow-sm">
                    <div className="grid gap-6">
                        {[
                            "Industrial leader of tube mill machinery manufacturing in China",
                            "In-depth knowledge of the latest tube & pipe making technologies",
                            "Over 30 years engineering experience in ERW tube mill machinery",
                            "Utmost flexibility to tailor our solutions to meet the customer's needs",
                            "Commitment to the cost-optimal full range of postsale services",
                            "Worldwide success references across over 40 countries",
                            "Always uphold the highest standards of integrity"
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-start gap-4 group">
                                <div className="mt-1 flex-shrink-0">
                                    <CheckCircle className="w-6 h-6 text-cyan-600 dark:text-cyan-400 group-hover:text-cyan-500 transition-colors" />
                                </div>
                                <p className="text-foreground/80 text-lg group-hover:text-foreground transition-colors duration-300">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Core Values & Approach */}
            <div className="max-w-7xl mx-auto mb-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Philosophy */}
                    <div className="p-8 rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#f5f5f5] dark:bg-neutral-900/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="mb-6 inline-block p-4 rounded-2xl bg-cyan-100 dark:bg-cyan-900/30">
                            <ShieldCheck className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-4">Philosophy</h3>
                        <p className="text-foreground/80 leading-relaxed">
                            Every client is unique, every solution is different. Assuring a complete customer satisfaction is set to be the first priority at SRET. To this end, it always distills down to a single word: Trust. SRET upholds the highest standards of INTEGRITY at all times.
                        </p>
                    </div>

                    {/* Integration */}
                    <div className="p-8 rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#f5f5f5] dark:bg-neutral-900/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="mb-6 inline-block p-4 rounded-2xl bg-cyan-100 dark:bg-cyan-900/30">
                            <Network className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-4">Integration</h3>
                        <p className="text-foreground/80 leading-relaxed">
                            A professional team for project integration management coordinating all elements of the project to ensure the delivery of the entire tube mill on time, specifications, and budget. The seamless combination and coordination of various processes, equipment, and systems can achieve efficient tube production. And we are able to create a cohesive production ecosystem where all elements work together to deliver high-quality tubes with minimum waste and maximum reliability.
                        </p>
                    </div>

                    {/* Automation */}
                    <div className="p-8 rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#f5f5f5] dark:bg-neutral-900/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="mb-6 inline-block p-4 rounded-2xl bg-cyan-100 dark:bg-cyan-900/30">
                            <Cpu className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-4">Automation</h3>
                        <p className="text-foreground/80 leading-relaxed">
                            Adoption of automatic control systems and intelligent equipment realizes the automated production process from raw material feeding, pipe forming, welding, sizing, cutting to quality inspection. It also reduces labor intensity and costs by replacing labor-intensive tasks, requiring fewer workers who can shift to value-added roles like maintenance and supervision. Meanwhile, tube-mil tailored MES provides manufacturing plan & control, cost management, quality control, and more upon request.
                        </p>
                    </div>

                    {/* Success Stories */}
                    <div className="p-8 rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#f5f5f5] dark:bg-neutral-900/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="mb-6 inline-block p-4 rounded-2xl bg-cyan-100 dark:bg-cyan-900/30">
                            <Globe className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-4">Success Stories & Reference</h3>
                        <p className="text-foreground/80 leading-relaxed">
                            Whether one machine or entire tube mill line, SRET is the right supplier you may trust for help. Our goal is to provide pipe & tube manufacturer with technologies and solutions to achieve ultimate product quality, reduced operation expenses, and subsequent competitiveness. SRET is proud of its extensive know-how of ERW tube & pipe manufacturing industry, which comes from its hand-on experience on designing, engineering, and commissioning of hundreds of pipe & tube mill equipments or complete lines for customers from over 40 countries across continents.
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats / Values */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                {[
                    { label: 'Founded', value: '1989' },
                    { label: 'Countries Served', value: '20+' },
                    { label: 'Patents', value: '50+' },
                ].map((stat, idx) => (
                    <div key={idx} className="glass p-10 rounded-2xl text-center">
                        <div className="text-4xl md:text-5xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">{stat.value}</div>
                        <div className="text-foreground/70 uppercase tracking-widest text-sm">{stat.label}</div>
                    </div>
                ))}
            </div>
        </main>
    );
}
