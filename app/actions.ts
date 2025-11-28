'use server';

import { z } from 'zod';
import { saveProduct, deleteProduct, Product } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { writeFile } from 'fs/promises';
import path from 'path';

const productSchema = z.object({
    id: z.string().optional(),
    nameEn: z.string().min(1, "English Name is required"),
    nameTr: z.string().min(1, "Turkish Name is required"),
    descriptionEn: z.string().min(1, "English Description is required"),
    descriptionTr: z.string().min(1, "Turkish Description is required"),
    price: z.coerce.number().min(0, "Price must be positive"),
    category: z.enum(['Scarf', 'Shawl']),
    stock: z.coerce.number().int().min(0, "Stock must be non-negative"),
    // images: z.string().transform((str) => str.split(',').map((s) => s.trim()).filter((s) => s.length > 0)), // Old way
    slug: z.string().min(1, "Slug is required"),
    colors: z.string().optional().transform((str) => str ? str.split(',').map((s) => s.trim()) : []),
    material: z.string().optional(),
});

import { unlink } from 'fs/promises';

// ... imports

export async function saveProductAction(prevState: any, formData: FormData) {
    const rawData = Object.fromEntries(formData.entries());

    // Validate non-file fields first
    const result = productSchema.safeParse(rawData);

    if (!result.success) {
        return { success: false, errors: result.error.flatten().fieldErrors };
    }

    // Handle File Uploads
    const imageFiles = formData.getAll('images') as File[];
    const newImageUrls: string[] = [];

    if (imageFiles.length > 0 && imageFiles[0].size > 0) {
        for (const file of imageFiles) {
            if (file.size === 0) continue;

            const buffer = Buffer.from(await file.arrayBuffer());
            const filename = `${Date.now()}-${file.name.replaceAll(' ', '_')}`;
            const uploadDir = path.join(process.cwd(), 'public', 'uploads');

            try {
                await writeFile(path.join(uploadDir, filename), buffer);
                newImageUrls.push(`/uploads/${filename}`);
            } catch (error) {
                console.error('Error uploading file:', error);
                return { success: false, message: 'Failed to upload images' };
            }
        }
    }

    // Handle existing images (for updates)
    // We need to fetch the existing product to get its images if we are updating
    // But since we don't have a direct getProductById here easily without importing, 
    // and we want to avoid too much logic in action if possible.
    // However, for simplicity, let's fetch all products and find.
    let existingImages: string[] = [];
    if (result.data.id) {
        const { getProducts } = await import('@/lib/db');
        const products = await getProducts();
        const existingProduct = products.find(p => p.id === result.data.id);
        if (existingProduct) {
            existingImages = existingProduct.images;
        }
    }

    const product: Product = {
        id: result.data.id || crypto.randomUUID(),
        name: { en: result.data.nameEn, tr: result.data.nameTr },
        description: { en: result.data.descriptionEn, tr: result.data.descriptionTr },
        price: result.data.price,
        category: result.data.category,
        stock: result.data.stock,
        // Combine existing images with new ones. 
        // Note: This simple logic appends. It doesn't support deleting specific existing images yet.
        images: [...existingImages, ...newImageUrls],
        slug: result.data.slug,
        colors: result.data.colors,
        material: result.data.material,
    };

    await saveProduct(product);
    revalidatePath('/admin/products');
    revalidatePath('/shop');
    revalidatePath('/');

    return { success: true, message: 'Product saved successfully' };
}

export async function deleteProductAction(id: string) {
    const { getProducts } = await import('@/lib/db');
    const products = await getProducts();
    const product = products.find(p => p.id === id);

    if (product && product.images) {
        for (const imageUrl of product.images) {
            // Only delete if it's a local upload
            if (imageUrl.startsWith('/uploads/')) {
                const filePath = path.join(process.cwd(), 'public', imageUrl);
                try {
                    await unlink(filePath);
                } catch (e) {
                    console.error(`Failed to delete image ${filePath}:`, e);
                }
            }
        }
    }

    await deleteProduct(id);
    revalidatePath('/admin/products');
    revalidatePath('/shop');
    revalidatePath('/');
}
