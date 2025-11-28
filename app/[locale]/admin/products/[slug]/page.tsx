import { getProductBySlug } from '@/lib/db';
import ProductForm from '../_components/product-form';
import { notFound } from 'next/navigation';

export default async function EditProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = await getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Edit Product</h1>
            </div>
            <ProductForm product={product} />
        </div>
    );
}
