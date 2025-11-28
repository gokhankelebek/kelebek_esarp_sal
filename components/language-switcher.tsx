'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { Globe } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const toggleDropdown = () => setIsOpen(!isOpen);

    const switchLocale = (newLocale: string) => {
        router.replace(pathname, { locale: newLocale });
        setIsOpen(false);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={toggleDropdown}
                className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors p-2 rounded-md hover:bg-gray-50"
                aria-label="Select Language"
            >
                <Globe className="w-5 h-5" />
                <span className="uppercase font-medium text-sm">{locale}</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50"
                    >
                        <button
                            onClick={() => switchLocale('en')}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${locale === 'en' ? 'text-blue-600 font-medium' : 'text-gray-700'
                                }`}
                        >
                            English
                        </button>
                        <button
                            onClick={() => switchLocale('tr')}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${locale === 'tr' ? 'text-blue-600 font-medium' : 'text-gray-700'
                                }`}
                        >
                            Türkçe
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
