import { getProducts } from '@/lib/db';
import ProductCard from '@/components/product-card';
import { Link } from '@/i18n/routing';
import { getTranslations } from 'next-intl/server';

export default async function ShopPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>;
}) {
    const allProducts = await getProducts();
    const { category } = await searchParams;
    const t = await getTranslations('Navbar');
    const tCommon = await getTranslations('Common');

    const filteredProducts = category
        ? allProducts.filter((p) => p.category === category)
        : allProducts;

    const categories = ['Scarf', 'Shawl'];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-8">
                <h1 className="text-4xl font-serif font-bold text-gray-900">
                    {category ? (category === 'Scarf' ? t('scarves') : t('shawls')) : t('shopAll')}
                </h1>

                {/* Filter Links */}
                <div className="flex space-x-4 mt-4 md:mt-0">
                    <Link
                        href="/shop"
                        className={`text-sm font-medium ${!category ? 'text-black underline' : 'text-gray-500 hover:text-black'}`}
                    >
                        {t('shopAll')}
                    </Link>
                    {categories.map((cat) => (
                        <Link
                            key={cat}
                            href={`/shop?category=${cat}`}
                            className={`text-sm font-medium ${category === cat ? 'text-black underline' : 'text-gray-500 hover:text-black'}`}
                        >
                            {cat === 'Scarf' ? t('scarves') : t('shawls')}
                        </Link>
                    ))}
                </div>
            </div>

            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <p className="text-gray-500 text-lg">No products found in this category.</p>
                    <Link href="/shop" className="text-blue-600 hover:underline mt-4 inline-block">
                        View all products
                    </Link>
                </div>
            )}
        </div>
    );
}
