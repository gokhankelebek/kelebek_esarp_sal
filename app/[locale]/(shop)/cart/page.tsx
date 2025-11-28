'use client';

import { Link } from '@/i18n/routing';
import { Trash2, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function CartPage() {
    const t = useTranslations('Navbar'); // Reusing 'cart' from Navbar
    const tCommon = useTranslations('Common');

    // Mock cart items
    const cartItems: {
        id: string;
        name: string;
        price: number;
        quantity: number;
        image: string;
        color: string;
    }[] = [
            {
                id: '1',
                name: 'Silk Touch Scarf - Midnight Blue',
                price: 29.99,
                quantity: 1,
                image: '/images/scarf-blue-1.jpg', // Placeholder
                color: 'Blue',
            },
            {
                id: '2',
                name: 'Cashmere Shawl - Beige',
                price: 89.99,
                quantity: 2,
                image: '/images/shawl-beige-1.jpg', // Placeholder
                color: 'Beige',
            },
        ];

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping: number = 0; // Free shipping
    const total = subtotal + shipping;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">{t('cart')}</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                                {/* <Image src={item.image} ... /> */}
                            </div>
                            <div className="ml-6 flex-1">
                                <div className="flex justify-between">
                                    <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                                    <p className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">{tCommon('colors')}: {item.color}</p>
                                <div className="flex justify-between items-center mt-4">
                                    <div className="flex items-center border border-gray-200 rounded-lg">
                                        <button className="px-3 py-1 hover:bg-gray-50">-</button>
                                        <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                                        <button className="px-3 py-1 hover:bg-gray-50">+</button>
                                    </div>
                                    <button className="text-gray-400 hover:text-red-600 transition-colors">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 p-8 rounded-xl h-fit">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>
                    <div className="space-y-4 mb-6">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Shipping</span>
                            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg text-gray-900">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>
                    <button className="w-full bg-black text-white py-4 rounded-full font-medium hover:bg-gray-800 transition-colors flex items-center justify-center">
                        Proceed to Checkout
                        <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                    <p className="text-xs text-gray-500 text-center mt-4">
                        Secure Checkout - SSL Encrypted
                    </p>
                </div>
            </div>
        </div>
    );
}
