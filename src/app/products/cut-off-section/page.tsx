import ProductDetailTemplate from '@/components/ProductDetailTemplate';
import { productCategories } from '@/data/products';
import { notFound } from 'next/navigation';

export default function CutOffSectionPage() {
    const product = productCategories.find(p => p.id === 'cut-off-section');
    if (!product) return notFound();
    return <ProductDetailTemplate product={product} />;
}
