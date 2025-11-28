import { Link } from '@/i18n/routing';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function Footer() {
    const t = useTranslations('Footer');
    const tNav = useTranslations('Navbar');

    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-serif font-bold">KELEBEK</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Premium scarves and shawls for the modern woman.
                            Elevate your style with our curated collection.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Shop</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link href="/shop" className="hover:text-white transition-colors">{tNav('shopAll')}</Link></li>
                            <li><Link href="/shop?category=Scarf" className="hover:text-white transition-colors">{tNav('scarves')}</Link></li>
                            <li><Link href="/shop?category=Shawl" className="hover:text-white transition-colors">{tNav('shawls')}</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link href="/about" className="hover:text-white transition-colors">{t('about')}</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">{t('contact')}</Link></li>
                            <li><Link href="/shipping" className="hover:text-white transition-colors">{t('shipping')}</Link></li>
                            <li><Link href="/admin" className="hover:text-white transition-colors">Admin Login</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">{t('newsletter')}</h4>
                        <p className="text-gray-400 text-sm mb-4">{t('subscribe')}</p>
                        <form className="flex">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-gray-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
                            />
                            <button className="bg-white text-black px-4 py-2 rounded-r-lg font-medium hover:bg-gray-200 transition-colors">
                                {t('join')}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} Kelebek Esarp & Sal. {t('rights')}
                </div>
            </div>
        </footer>
    );
}
