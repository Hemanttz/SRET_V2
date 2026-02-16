import ProductDetailTemplate from '@/components/ProductDetailTemplate';
import { productCategories } from '@/data/products';
import { notFound } from 'next/navigation';

export default function EntrySectionPage() {
    const product = productCategories.find(p => p.id === 'entry-section');
    if (!product) return notFound();
    return <ProductDetailTemplate product={product} />;
}
