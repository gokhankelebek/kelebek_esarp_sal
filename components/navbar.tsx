'use client';

import { Link } from '@/i18n/routing';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';

import LanguageSwitcher from './language-switcher';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const t = useTranslations('Navbar');

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="text-2xl font-serif font-bold text-gray-900 tracking-tight">
                            KELEBEK
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">{t('home')}</Link>
                        <Link href="/shop" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">{t('shopAll')}</Link>
                        <Link href="/shop?category=Scarf" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">{t('scarves')}</Link>
                        <Link href="/shop?category=Shawl" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">{t('shawls')}</Link>
                    </div>

                    {/* Icons */}
                    <div className="hidden md:flex items-center space-x-6">
                        <LanguageSwitcher />

                        <SignedOut>
                            <SignInButton mode="modal">
                                <button className="text-gray-600 hover:text-gray-900 transition-colors font-medium text-sm">
                                    Sign In
                                </button>
                            </SignInButton>
                        </SignedOut>
                        <SignedIn>
                            <UserButton />
                        </SignedIn>

                        <button className="text-gray-600 hover:text-gray-900 transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                        <Link href="/cart" className="text-gray-600 hover:text-gray-900 transition-colors relative">
                            <ShoppingBag className="w-5 h-5" />
                            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <LanguageSwitcher />
                        <SignedIn>
                            <UserButton />
                        </SignedIn>
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-gray-900">
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            <Link href="/" className="block px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">{t('home')}</Link>
                            <Link href="/shop" className="block px-3 py-2 text-base font-medium text-gray-600 rounded-md hover:bg-gray-50">{t('shopAll')}</Link>
                            <Link href="/shop?category=Scarf" className="block px-3 py-2 text-base font-medium text-gray-600 rounded-md hover:bg-gray-50">{t('scarves')}</Link>
                            <Link href="/shop?category=Shawl" className="block px-3 py-2 text-base font-medium text-gray-600 rounded-md hover:bg-gray-50">{t('shawls')}</Link>
                            <SignedOut>
                                <SignInButton mode="modal">
                                    <button className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 rounded-md hover:bg-gray-50">
                                        Sign In
                                    </button>
                                </SignInButton>
                            </SignedOut>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
