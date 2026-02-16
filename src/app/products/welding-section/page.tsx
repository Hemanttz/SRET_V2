import ProductDetailTemplate from '@/components/ProductDetailTemplate';
import { productCategories } from '@/data/products';
import { notFound } from 'next/navigation';

export default function WeldingSectionPage() {
    const product = productCategories.find(p => p.id === 'welding-section');
    if (!product) return notFound();
    return <ProductDetailTemplate product={product} />;
}
