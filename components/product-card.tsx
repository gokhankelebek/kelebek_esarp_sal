import Link from 'next/link';
import { Product } from '@/lib/db';
import { ArrowRight } from 'lucide-react';
import { useLocale } from 'next-intl';

export default function ProductCard({ product }: { product: Product }) {
    const locale = useLocale();
    const name = product.name[locale as 'en' | 'tr'];

    return (
        <Link href={`/product/${product.slug}`} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-100 mb-4">
                {/* Image Placeholder - In a real app, use next/image */}
                <div className="absolute inset-0 bg-gray-200 group-hover:bg-gray-300 transition-colors flex items-center justify-center text-gray-400">
                    {/* If we had real images, we'd render them here. For now, just a placeholder text or icon */}
                    <span className="text-sm font-medium">{product.category}</span>
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />

                {/* Quick Add Button (Optional) */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-white p-2 rounded-full shadow-md">
                        <ArrowRight className="w-4 h-4 text-black" />
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{name}</h3>
                <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                <p className="font-semibold text-gray-900">${product.price.toFixed(2)}</p>
            </div>
        </Link>
    );
}
