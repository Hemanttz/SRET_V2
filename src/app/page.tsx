import Hero from '@/components/Hero';
import ProductCategories from '@/components/ProductCategories';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <ProductCategories />

      {/* Introduction Section placeholder - to be fleshed out with "About" content */}
      <section className="w-full py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Precision Engineering for <span className="text-cyan-400">Superior Tubes</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              SRET Equipment Technology Co., Ltd. is a premier manufacturer specializing in ERW tube mill lines.
              With over three decades of experience, we combine traditional craftsmanship with cutting-edge
              technology to deliver equipment that defines industry standards.
            </p>
            <Link href="/about" className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center group">
              Learn more about our legacy
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m0-4H3" />
              </svg>
            </Link>
          </div>
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden glass border-0 bg-gradient-to-br from-gray-900 to-black">
            {/* Placeholder for an image */}
            <div className="absolute inset-0">
              <Image
                src="https://www.sret-tech.com/wp-content/uploads/2025/09/About-us-1-3-300x220.jpg"
                alt="SRET Machinery"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features / Why Choose Us */}
      <section className="w-full py-20 bg-slate-50 dark:bg-neutral-900 border-t border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Why Choose SRET?</h2>
            <div className="w-24 h-1 bg-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Advanced Technology', desc: 'State-of-the-art solid state high frequency welding.' },
              { title: 'Custom Solutions', desc: 'Tailored equipment designs to meet specific production needs.' },
              { title: 'Global Trust', desc: 'Exported to over 20 countries with verified reliability.' }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:shadow-lg hover:border-cyan-500/30 transition-all duration-300">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
