import { getProductBySlug } from '@/lib/db';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { ArrowLeft, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';
import { getTranslations, getLocale } from 'next-intl/server';

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const product = await getProductBySlug(slug);
    const locale = await getLocale();

    if (!product) {
        return {
            title: 'Product Not Found',
        };
    }

    const name = product.name[locale as 'en' | 'tr'];
    const description = product.description[locale as 'en' | 'tr'];

    return {
        title: `${name} | Kelebek Esarp & Sal`,
        description: description,
        openGraph: {
            title: name,
            description: description,
            images: product.images,
        },
    };
}

export default async function ProductPage({ params }: Props) {
    const { slug } = await params;
    const product = await getProductBySlug(slug);
    const tCommon = await getTranslations('Common');
    const locale = await getLocale();

    if (!product) {
        notFound();
    }

    const name = product.name[locale as 'en' | 'tr'];
    const description = product.description[locale as 'en' | 'tr'];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link href="/shop" className="inline-flex items-center text-gray-500 hover:text-black mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {tCommon('backToShop')}
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="aspect-[3/4] bg-gray-100 rounded-2xl overflow-hidden relative">
                        {/* Main Image Placeholder */}
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-200">
                            {/* <Image src={product.images[0]} ... /> */}
                            <span className="text-lg font-medium">{name} Image</span>
                        </div>
                    </div>
                    {/* Thumbnails (if multiple images) */}
                    {product.images.length > 1 && (
                        <div className="grid grid-cols-4 gap-4">
                            {product.images.map((img, idx) => (
                                <div key={idx} className="aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:ring-2 ring-black transition-all">
                                    <div className="w-full h-full bg-gray-200" />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div>
                    <span className="text-sm font-medium text-blue-600 uppercase tracking-wider">{product.category}</span>
                    <h1 className="text-4xl font-serif font-bold text-gray-900 mt-2 mb-4">{name}</h1>
                    <p className="text-2xl font-semibold text-gray-900 mb-6">${product.price.toFixed(2)}</p>

                    <div className="prose prose-gray mb-8 text-gray-600 leading-relaxed">
                        <p>{description}</p>
                    </div>

                    {/* Attributes */}
                    <div className="space-y-6 mb-10">
                        {product.colors && product.colors.length > 0 && (
                            <div>
                                <h3 className="text-sm font-medium text-gray-900 mb-3">{tCommon('colors')}</h3>
                                <div className="flex space-x-3">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            className="px-4 py-2 border border-gray-200 rounded-full text-sm hover:border-black hover:bg-gray-50 transition-all"
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {product.material && (
                            <div>
                                <h3 className="text-sm font-medium text-gray-900 mb-1">{tCommon('material')}</h3>
                                <p className="text-gray-600">{product.material}</p>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-4 mb-10">
                        <button className="flex-1 bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-all flex items-center justify-center space-x-2">
                            <ShoppingBag className="w-5 h-5" />
                            <span>{tCommon('addToCart')}</span>
                        </button>
                    </div>

                    {/* Trust Badges */}
                    <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-100">
                        <div className="flex items-center space-x-3 text-gray-600">
                            <Truck className="w-5 h-5" />
                            <span className="text-sm">Free shipping over $100</span>
                        </div>
                        <div className="flex items-center space-x-3 text-gray-600">
                            <ShieldCheck className="w-5 h-5" />
                            <span className="text-sm">Secure checkout</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* JSON-LD for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Product',
                        name: product.name,
                        description: product.description,
                        image: product.images,
                        offers: {
                            '@type': 'Offer',
                            price: product.price,
                            priceCurrency: 'USD',
                            availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
                        },
                    }),
                }}
            />
        </div>
    );
}
