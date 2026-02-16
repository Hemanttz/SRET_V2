import ProductDetailTemplate from '@/components/ProductDetailTemplate';
import { productCategories } from '@/data/products';
import { notFound } from 'next/navigation';

export default function StripProcessingLinePage() {
    const product = productCategories.find(p => p.id === 'strip-processing-line');
    if (!product) return notFound();
    return <ProductDetailTemplate product={product} />;
}
