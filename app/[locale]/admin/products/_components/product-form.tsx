'use client';

import { saveProductAction } from '@/app/actions';
import { Product } from '@/lib/db';
import { useFormStatus, useFormState } from 'react-dom';
import { useState, useEffect } from 'react';
import { Upload, X } from 'lucide-react';

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {pending ? 'Saving...' : 'Save Product'}
        </button>
    );
}

type State = {
    success: boolean;
    message?: string;
    errors?: {
        [key: string]: string[];
    };
};

const initialState: State = {
    success: false,
    message: '',
    errors: {}
};

export default function ProductForm({ product }: { product?: Product }) {
    const [state, formAction] = useFormState(saveProductAction, initialState);
    const [previews, setPreviews] = useState<string[]>(product?.images || []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            const newPreviews = Array.from(files).map(file => URL.createObjectURL(file));
            setPreviews(prev => [...prev, ...newPreviews]);
        }
    };

    const removePreview = (index: number) => {
        setPreviews(prev => prev.filter((_, i) => i !== index));
        // Note: This only removes the preview. Removing the actual file from input is tricky without a custom file uploader component.
        // For a simple native input, clearing the value clears all files.
        // In a real app, we'd use a more robust solution or just let the user re-select.
    };

    return (
        <form action={formAction} className="space-y-6 max-w-2xl bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            {product && <input type="hidden" name="id" value={product.id} />}

            {state?.message && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm">
                    {state.message}
                </div>
            )}

            <div className="grid grid-cols-1 gap-6">
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="nameEn" className="block text-sm font-medium text-gray-700 mb-1">Product Name (EN)</label>
                        <input
                            type="text"
                            id="nameEn"
                            name="nameEn"
                            required
                            defaultValue={product?.name.en}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            placeholder="e.g. Silk Touch Scarf"
                        />
                        {state?.errors?.nameEn && <p className="text-red-500 text-xs mt-1">{state.errors.nameEn}</p>}
                    </div>
                    <div>
                        <label htmlFor="nameTr" className="block text-sm font-medium text-gray-700 mb-1">Product Name (TR)</label>
                        <input
                            type="text"
                            id="nameTr"
                            name="nameTr"
                            required
                            defaultValue={product?.name.tr}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            placeholder="Örn. İpek Dokulu Eşarp"
                        />
                        {state?.errors?.nameTr && <p className="text-red-500 text-xs mt-1">{state.errors.nameTr}</p>}
                    </div>
                </div>

                <div>
                    <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-1">Slug (URL)</label>
                    <input
                        type="text"
                        id="slug"
                        name="slug"
                        required
                        defaultValue={product?.slug}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        placeholder="e.g. silk-touch-scarf"
                    />
                    {state?.errors?.slug && <p className="text-red-500 text-xs mt-1">{state.errors.slug}</p>}
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="descriptionEn" className="block text-sm font-medium text-gray-700 mb-1">Description (EN)</label>
                        <textarea
                            id="descriptionEn"
                            name="descriptionEn"
                            required
                            defaultValue={product?.description.en}
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            placeholder="Product description in English..."
                        />
                        {state?.errors?.descriptionEn && <p className="text-red-500 text-xs mt-1">{state.errors.descriptionEn}</p>}
                    </div>
                    <div>
                        <label htmlFor="descriptionTr" className="block text-sm font-medium text-gray-700 mb-1">Description (TR)</label>
                        <textarea
                            id="descriptionTr"
                            name="descriptionTr"
                            required
                            defaultValue={product?.description.tr}
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            placeholder="Türkçe ürün açıklaması..."
                        />
                        {state?.errors?.descriptionTr && <p className="text-red-500 text-xs mt-1">{state.errors.descriptionTr}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            required
                            min="0"
                            step="0.01"
                            defaultValue={product?.price}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                        {state?.errors?.price && <p className="text-red-500 text-xs mt-1">{state.errors.price}</p>}
                    </div>

                    <div>
                        <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                        <input
                            type="number"
                            id="stock"
                            name="stock"
                            required
                            min="0"
                            defaultValue={product?.stock}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                        {state?.errors?.stock && <p className="text-red-500 text-xs mt-1">{state.errors.stock}</p>}
                    </div>
                </div>

                <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                        id="category"
                        name="category"
                        required
                        defaultValue={product?.category || 'Scarf'}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    >
                        <option value="Scarf">Scarf</option>
                        <option value="Shawl">Shawl</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="images" className="block text-sm font-medium text-gray-700 mb-1">Product Images</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                        <input
                            type="file"
                            id="images"
                            name="images"
                            multiple
                            accept="image/*"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">Click or drag to upload images</p>
                    </div>

                    {/* Previews */}
                    {previews.length > 0 && (
                        <div className="grid grid-cols-4 gap-4 mt-4">
                            {previews.map((src, idx) => (
                                <div key={idx} className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={src} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removePreview(idx)}
                                        className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="colors" className="block text-sm font-medium text-gray-700 mb-1">Colors (comma separated)</label>
                        <input
                            type="text"
                            id="colors"
                            name="colors"
                            defaultValue={product?.colors?.join(', ')}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            placeholder="Red, Blue, Green"
                        />
                    </div>
                    <div>
                        <label htmlFor="material" className="block text-sm font-medium text-gray-700 mb-1">Material</label>
                        <input
                            type="text"
                            id="material"
                            name="material"
                            defaultValue={product?.material}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            placeholder="Silk, Cotton"
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <SubmitButton />
            </div>
        </form>
    );
}
