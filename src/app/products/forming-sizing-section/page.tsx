import ProductDetailTemplate from '@/components/ProductDetailTemplate';
import { productCategories } from '@/data/products';
import { notFound } from 'next/navigation';

export default function FormingSizingSectionPage() {
    const product = productCategories.find(p => p.id === 'forming-sizing-section');
    if (!product) return notFound();
    return <ProductDetailTemplate product={product} />;
}
