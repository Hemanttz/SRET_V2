import ProductDetailTemplate from '@/components/ProductDetailTemplate';
import { productCategories } from '@/data/products';
import { notFound } from 'next/navigation';

export default function FinishingSectionPage() {
    const product = productCategories.find(p => p.id === 'finishing-section');
    if (!product) return notFound();
    return <ProductDetailTemplate product={product} />;
}
