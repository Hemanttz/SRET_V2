import ProductCard from '@/components/ProductCard';
import Image from 'next/image';
import { productCategories } from '@/data/products';

export const metadata = {
    title: 'Products | SRET Equipment Technology',
    description: 'Explore our range of high-quality ERW tube mill equipment.',
};

export default function ProductsPage() {
    return (
        <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                <div className="text-left">
                    <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                        Our <span className="text-cyan-600 dark:text-cyan-400">Products</span>
                    </h1>
                    <p className="text-xl text-foreground/80 leading-relaxed">
                        A full range of solutions to fit any ERW tube mill application: complete mills, single machines, mill accessories, and tooling.
                    </p>
                </div>
                <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10">
                    <Image
                        src="https://www.sret-tech.com/wp-content/uploads/2024/02/protop-scaled.jpg"
                        alt="SRET Products Overview"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </div>

            {/* Introduction Text */}
            <div className="max-w-4xl mx-auto space-y-8 text-foreground/80 leading-relaxed mb-20 text-lg">
                <div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">ERW Tube Mill Line and Machine</h2>
                    <p>
                        Our customers produce pipe & tubes, we supply the equipment and machinery. SRET has developed the reliable & innovative technologies and offers a complete line of ERW pipe & tube mill machinery for almost any applications, from entry line, forming & sizing mill, welding machine, flying cut off units, to end finishing machines. SRET machines continue to increase the productivity and yield on more than a thousand of installations around the world and help our customers stay competitive in today’s business environment.
                    </p>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">Specialized Equipment</h2>
                    <p>
                        In addition to the standard machines, we also provides specialized equipment that covers a huge diameter range of tubes and pipes. SRET leadership in large diameter tube manufacturing technology is built upon innovations and uncompromising excellence in designing and manufacturing. Working with pipe & tube producers, SRET is working toward transforming leading-edge concepts into highly efficient pipe & tube making plants.
                    </p>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">Why SRET?</h2>
                    <p>
                        Simply put, SRET understands your business. That claim is backed by 30-years experience in ERW tube & pipe making industry. Leveraging our knowledge of your business and our upmost flexibility, SRET is able to create the most economical solutions, to help you drive sustainable cost reduction and competitive advantage while guaranteeing the latest technology and product quality.
                    </p>
                </div>
                <div>
                    <p className="font-medium text-foreground">
                        Every pipe & tube mill line is unique! Experience from over thousands of successful cases worldwide, combined with the market’s most comprehensive offering, means that we can select the optimal and overall pipe & tube milling solution for your specific needs.
                    </p>
                </div>
            </div>

            {/* Technical Data Sheet */}
            <div className="mb-20">
                <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Technical Data Sheet</h2>
                <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-white/10 shadow-sm bg-white dark:bg-neutral-900/50">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-neutral-100 dark:bg-white/5 text-foreground font-semibold uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Model No.</th>
                                <th className="px-6 py-4">Size(mm)</th>
                                <th className="px-6 py-4">Thickness(mm)</th>
                                <th className="px-6 py-4">Speed(m/min)</th>
                                <th className="px-6 py-4">HF Welder SIC (kw)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200 dark:divide-white/10">
                            {[
                                { model: "QX32", size: "φ10 – φ32 / □10 – □25", thickness: "0.6 – 2.25", speed: "20 – 150", kw: "200" },
                                { model: "QX50", size: "φ12 – φ50 / □10 – □40", thickness: "1.2 – 2.75", speed: "20 – 130", kw: "300" },
                                { model: "QX76", size: "φ32 – φ76 / □25 – □70", thickness: "1.2 – 3.75", speed: "20 – 120", kw: "400" },
                                { model: "QX89", size: "φ32 – φ89 / □30 – □75", thickness: "1.5 – 3.75", speed: "30 – 110", kw: "400" },
                                { model: "QX114", size: "φ40 – φ114 / □32 – □90", thickness: "1.5 – 4.75", speed: "30 – 90", kw: "500" },
                                { model: "QX140", size: "φ48 – φ140 / □40 – □120", thickness: "1.5 – 6.0", speed: "30 – 80", kw: "600" },
                                { model: "QX165", size: "φ76 – φ165 / □60 – □130", thickness: "2.0 – 7.0", speed: "20 – 60", kw: "600" },
                                { model: "QX219", size: "φ89 – φ219 / □70 – □180", thickness: "2.0 – 8.0", speed: "15 – 50", kw: "800" },
                                { model: "QX273", size: "φ114 – φ273 / □89 – □200", thickness: "3.0 – 10.0", speed: "15 – 35", kw: "1000" },
                                { model: "QX325", size: "φ165 – φ325 / □130 – □260", thickness: "5.0 – 12.7", speed: "10 – 30", kw: "1200" },
                                { model: "QX355", size: "φ165 – φ355 / □130 – □280", thickness: "5.0 – 14.3", speed: "10 – 30", kw: "1200" },
                                { model: "QX406", size: "φ219 – φ406 / □180 – □300", thickness: "6.0 – 16.0", speed: "10 – 30", kw: "1500" },
                                { model: "QX457", size: "φ219 – φ457 / □180 – □360", thickness: "6.0 – 18.0", speed: "10 – 30", kw: "1500" },
                                { model: "QX508", size: "φ273 – φ508 / □200 – □400", thickness: "6.0 – 20.0", speed: "10 – 25", kw: "1800" },
                                { model: "QX610", size: "φ273 – φ610 / □200 – □480", thickness: "6.0 – 21.0", speed: "10 – 25", kw: "2100" },
                                { model: "QX660", size: "φ325 – φ660 / □250 – □500", thickness: "6.0 – 22.0", speed: "10 – 25", kw: "2100" },
                                { model: "QX711", size: "φ325 – φ711 / □250 – □600", thickness: "8.0 – 22.0", speed: "10 – 25", kw: "2400" },
                            ].map((row, idx) => (
                                <tr key={idx} className="hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-medium text-foreground">{row.model}</td>
                                    <td className="px-6 py-4 text-foreground/70">{row.size}</td>
                                    <td className="px-6 py-4 text-foreground/70">{row.thickness}</td>
                                    <td className="px-6 py-4 text-foreground/70">{row.speed}</td>
                                    <td className="px-6 py-4 text-foreground/70">{row.kw}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* DFT Forming Technical Data Sheet */}
            <div className="mb-20">
                <h2 className="text-3xl font-bold text-foreground mb-8 text-center">DFT Forming Technical Data Sheet</h2>
                <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-white/10 shadow-sm bg-white dark:bg-neutral-900/50">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-neutral-100 dark:bg-white/5 text-foreground font-semibold uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Model No.</th>
                                <th className="px-6 py-4">Size(mm)</th>
                                <th className="px-6 py-4">Thickness(mm)</th>
                                <th className="px-6 py-4">Speed(m/min)</th>
                                <th className="px-6 py-4">HF Welder SIC (kw)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200 dark:divide-white/10">
                            {[
                                { model: "QX – DFT120", size: "60×60 – 120×120 / 60×80 – 100×120", thickness: "1.8 – 6.0", speed: "20 – 60", kw: "600" },
                                { model: "QX – DFT150", size: "70×70 – 150×150 / 70×100 – 100×200", thickness: "2.0 – 8.0", speed: "15 – 50", kw: "800" },
                                { model: "QX – DFT200", size: "80×80 – 200×200 / 80×100 – 150×200", thickness: "3.0 – 10.0", speed: "15 – 35", kw: "1000" },
                                { model: "QX – DFT250", size: "100×100 – 250×250 / 100×150 – 200×250", thickness: "5.0 – 14.0", speed: "10 – 30", kw: "1200" },
                                { model: "QX – DFT300", size: "120×120 – 300×300 / 120×160 – 250×300", thickness: "5.0 – 15.0", speed: "10 – 30", kw: "1500" },
                                { model: "QX – DFT400", size: "180×180 – 400×400 / 180×220 – 300×400", thickness: "6.0 – 16.0", speed: "10 – 30", kw: "1800" },
                                { model: "QX – DFT500", size: "250×250 – 500×500 / 250×300 – 400×500", thickness: "6.0 – 18.0", speed: "10 – 30", kw: "2100" },
                                { model: "QX – DFT600", size: "300×300 – 600×600 / 300×400 – 500×600", thickness: "6.0 – 20.0", speed: "10 – 25", kw: "2400" },
                            ].map((row, idx) => (
                                <tr key={idx} className="hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-medium text-foreground">{row.model}</td>
                                    <td className="px-6 py-4 text-foreground/70">{row.size}</td>
                                    <td className="px-6 py-4 text-foreground/70">{row.thickness}</td>
                                    <td className="px-6 py-4 text-foreground/70">{row.speed}</td>
                                    <td className="px-6 py-4 text-foreground/70">{row.kw}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Video Section */}
            <div className="mb-20 max-w-5xl mx-auto">
                <div className="relative pt-[56.25%] rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10">
                    <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/-9dcyU0mNTA"
                        title="SRET Tube Mill Production Video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>

            {/* ERW Process Info */}
            <div className="max-w-4xl mx-auto mb-20 space-y-8 text-foreground/80 leading-relaxed text-lg">
                <div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">Electric Resistance Welding (ERW)</h2>
                    <p className="mb-4">
                        The Electric Resistance Welding ERW Tube Mill Line Machine is a critical piece of machine used inside the manufacturing of metal pipes and tubes. This business device plays a vital feature in generating splendid tubing for a big style of applications, beginning from structural purposes to transportation of fluids and gases.
                    </p>
                    <p>
                        The ERW way is known for its performance, consistency, and functionality to meet the demands of modern corporations. The time period “ERW” refers in specifically to the method of welding used, that’s based mostly on electric powered resistance and pressure to join the rims of rolled steel strips into tubular paperwork.
                    </p>
                </div>
                <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10">
                    <Image
                        src="https://www.sret-tech.com/wp-content/uploads/2025/10/Automatic-Shear-End-Welder-1.jpg"
                        alt="Automatic Shear End Welder"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* How It Works */}
            <div className="max-w-4xl mx-auto mb-20 space-y-8 text-foreground/80 leading-relaxed text-lg">
                <div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">How ERW Tube Mill Line Machine Works</h2>
                    <p className="mb-4">
                        The production approach evolved with uncoiling and flattening metal strips from big rolls. These strips are then continuously fed into the ERW Tube Mill Line, in which they’ll be formed into round tubes the usage of forming rollers. As the strip passes thru the rollers, its edges are frequently delivered together.
                    </p>
                    <p>
                        At the issue wherein the rims meet, immoderate-frequency electric powered present-day is done, which generates warmth due to the resistance of the steel. After welding, the tube passes via sizing and straightening sections to gain unique dimensions and uniformity. Finally, the tube is cut to the desired duration and might go through in addition finishing strategies, which incorporates deburring or inspection, earlier than being packaged for distribution.
                    </p>
                </div>
                <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10">
                    <Image
                        src="https://www.sret-tech.com/wp-content/uploads/2025/10/Cold-Saw-Flying-Cutoff-2.jpg"
                        alt="Cold Saw Flying Cutoff"
                        fill
                        className="object-cover"
                    />
                </div>
            </div >

            {/* Advantages */}
            <div className="max-w-4xl mx-auto mb-20 space-y-8 text-foreground/80 leading-relaxed text-lg">
                <div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">Advantages of ERW Tube Mill Line</h2>
                    <p className="mb-4">
                        One of the most massive blessings of the ERW Tube Mill Line Machine in China is its capability to offer tubes at excessive speeds, making it especially efficient for huge-scale production. Additionally, the use of electric powered powered resistance welding eliminates the need for outside welding substances, reducing standard production charges. The resulting weld seam is regularly as sturdy due to the fact the lowest fabric, making ERW tubes suitable for disturbing packages.
                    </p>
                    <p>
                        Another advantage is the ability of the ERW Tube Mill Machine Supplier in China. It can produce a large form of tube diameters and wall thicknesses via in truth changing the roller configurations and settings. This flexibility permits producers to cater to vital employer wishes without requiring separate machines for each duration or form.
                    </p>
                </div>
                <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10">
                    <Image
                        src="https://www.sret-tech.com/wp-content/uploads/2025/09/Obrital-Milling-Type-Cold-Saw-Cut-Off-1-2.jpg"
                        alt="Orbital Milling Type Cold Saw"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Modern Enhancements */}
            <div className="max-w-4xl mx-auto mb-20 space-y-8 text-foreground/80 leading-relaxed text-lg">
                <div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">Modern Enhancements in ERW Technology</h2>
                    <p className="mb-4">
                        With the improvement of the era, the current ERW Tube Mill Machine has seen large enhancements in automation, precision, and first-rate management. Computer-controlled systems permit for real-time monitoring of the welding method, ensuring consistent exceptional throughout huge manufacturing runs. Features on the side of automatic cloth feeding, digital length structures, and inline inspection devices have superior productivity and reduced waste.
                    </p>
                    <p>
                        Moreover, enhancements in excessive-frequency welding technology have brought on better management over heat generation, resulting in purifier weld seams and reduced electricity consumption. As the call for higher, best and greater fee-inexperienced manufacturing continues to upward thrust, the ERW Tube Mill stays at the forefront of metallic tube manufacturing.
                    </p>
                </div>
                <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10">
                    <Image
                        src="https://www.sret-tech.com/wp-content/uploads/2025/09/Cold-Saw-Flying-Cutoff-of-Two-Travelling-Carriage-1.jpg"
                        alt="Cold Saw Flying Cutoff of Two Travelling Carriage"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Challenges and Maintenance */}
            <div className="max-w-4xl mx-auto mb-20 space-y-8 text-foreground/80 leading-relaxed text-lg">
                <div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">Challenges and Maintenance</h2>
                    <p className="mb-4">
                        Despite its many advantages, the ERW Tube Mill Line isn’t always without worrying situations. Operators should frequently display the alignment of the rollers, the sharpness of the reducing blades, and the stability of the electric cutting-edge applied in welding. Misalignments or fluctuations in electric output can bring about horrible weld exceptional or dimensional inaccuracies.
                    </p>
                    <p>
                        Regular protection is critical to preserve the gadget running successfully. This includes lubrication of moving factors, cleansing of electrodes, and opportunity of worn components. Many manufacturers now put into effect predictive preservation systems the use of sensors and facts analytics to reduce downtime and growth device existence.
                    </p>
                </div>
                <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10">
                    <Image
                        src="https://www.sret-tech.com/wp-content/uploads/2025/10/ERW-Tube-Mill9.jpg"
                        alt="ERW Tube Mill Maintenance"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Environmental and Economic Considerations */}
            <div className="max-w-4xl mx-auto mb-20 space-y-8 text-foreground/80 leading-relaxed text-lg">
                <div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">Environmental and Economic Considerations</h2>
                    <p className="mb-4">
                        From an environmental perspective, ERW Tube Mill Line Machine Manufacturer in China has several favorable attributes. The system generates a terrific deal of much less waste in evaluation to a few distinct welding techniques, and the capability to recycle steel in addition contributes to its sustainability. Additionally, the electricity overall performance of excessive-frequency welding reduces the general carbon footprint of manufacturing.
                    </p>
                    <p>
                        Sret-Tech offers huge economic savings over extraordinary techniques, especially for large-scale production. The rate consistent with units is lower, and the velocity of manufacturing guarantees that supply can meet calls for immediate. This makes ERW Tube Mill Lines an appealing alternative for agencies aiming to balance brilliant with profitability.
                    </p>
                </div>
                <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-white/10">
                    <Image
                        src="https://www.sret-tech.com/wp-content/uploads/2025/10/Single-Drum-Uncoiler-4.jpg"
                        alt="Single Drum Uncoiler"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* FAQ */}
            <div className="max-w-4xl mx-auto mb-20 space-y-8 text-foreground/80 leading-relaxed text-lg">
                <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions about ERW Tube Mill Line Machine</h2>
                <div className="space-y-6">
                    <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">What Is The Difference Between ERW And Seamless Tubes?</h3>
                        <p>ERW tubes are made through the manner of welding the edges of metallic strips together, at the same time as seamless tubes are made through a way of piercing a strong billet. Seamless tubes are normally used for excessive-pressure programs, however ERW Tube Mill are greater rate-colorful and sufficient for max structural and fluid delivery features.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">Is The Weld Seam In Erw Tubes Visible?</h3>
                        <p>In most instances, the weld seam in ERW Tube Mill Line Machine is minimum and may be removed or smoothed at some point during finishing. While it might be seen on close inspection, it no longer commonly has an effect on the electricity or common usual performance of the tube.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">What Substances Are Commonly Utilized In Erw Tube Mills?</h3>
                        <p>Carbon steel is the most unusual fabric applied in ERW tube generators, however stainless-steel and specific alloyed steels moreover may be processed, relying on the application and gadget skills.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">Can ERW Tube Mill Be Used For Transporting Consuming Water?</h3>
                        <p>Yes, ERW Tube Mill may be used for potable water if they may be nicely protected or galvanized and meet the health and safety requirements of the location in which they’re used.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">How Prolonged Does An Erw Tube Mill Line Final?</h3>
                        <p>With proper safety and regular servicing, an ERW Tube Mill Line Machine can last for several years. The lifespan is based upon at the operating situations, usage frequency, and amazing of the machine.</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {productCategories.map((product, index) => (
                    <ProductCard
                        key={product.id}
                        title={product.title}
                        description={product.description}
                        href={`/products/${product.id}`}
                        index={index}
                    />
                ))}
            </div>
        </main >
    );
}
