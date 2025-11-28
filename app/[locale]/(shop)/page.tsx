'use client';

import { Link } from '@/i18n/routing';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function HomePage() {
    const tHero = useTranslations('Hero');
    const tFeatured = useTranslations('Featured');
    const tNavbar = useTranslations('Navbar');

    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-gray-50">
                <div className="absolute inset-0 z-0">
                    {/* Placeholder for a real hero image. Using a gradient for now. */}
                    <div className="w-full h-full bg-gradient-to-r from-gray-100 to-gray-200" />
                    {/* If we had an image: <Image src="/hero.jpg" fill className="object-cover" /> */}
                </div>

                <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 leading-tight"
                    >
                        {tHero('title')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
                    >
                        {tHero('subtitle')}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Link
                            href="/shop"
                            className="inline-flex items-center bg-black text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-800 transition-all transform hover:scale-105"
                        >
                            {tHero('cta')}
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-serif font-bold text-gray-900">{tFeatured('title')}</h2>
                    <p className="text-gray-500 mt-2">{tFeatured('subtitle')}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Category 1 */}
                    <Link href="/shop?category=Scarf" className="group relative h-96 overflow-hidden rounded-2xl">
                        <div className="absolute inset-0 bg-gray-200 transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                        <div className="absolute bottom-0 left-0 p-8">
                            <h3 className="text-3xl font-serif font-bold text-white mb-2">{tNavbar('scarves')}</h3>
                            <span className="text-white/90 flex items-center group-hover:underline">
                                {tFeatured('viewCollection')} <ArrowRight className="ml-2 w-4 h-4" />
                            </span>
                        </div>
                    </Link>

                    {/* Category 2 */}
                    <Link href="/shop?category=Shawl" className="group relative h-96 overflow-hidden rounded-2xl">
                        <div className="absolute inset-0 bg-gray-300 transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                        <div className="absolute bottom-0 left-0 p-8">
                            <h3 className="text-3xl font-serif font-bold text-white mb-2">{tNavbar('shawls')}</h3>
                            <span className="text-white/90 flex items-center group-hover:underline">
                                {tFeatured('viewCollection')} <ArrowRight className="ml-2 w-4 h-4" />
                            </span>
                        </div>
                    </Link>
                </div>
            </section>

            {/* Value Props */}
            <section className="bg-gray-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                                <span className="text-2xl">✨</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Premium Quality</h3>
                            <p className="text-gray-500">Finest materials sourced from around the world.</p>
                        </div>
                        <div>
                            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                                <span className="text-2xl">🚚</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Fast Shipping</h3>
                            <p className="text-gray-500">Free delivery on orders over $100.</p>
                        </div>
                        <div>
                            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                                <span className="text-2xl">💬</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
                            <p className="text-gray-500">Dedicated team to assist you anytime.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
