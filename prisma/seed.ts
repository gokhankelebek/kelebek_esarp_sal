import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import 'dotenv/config';

const prisma = new PrismaClient();

async function main() {
    const productsFilePath = path.join(process.cwd(), 'data', 'products.json');

    if (!fs.existsSync(productsFilePath)) {
        console.log('No products.json found, skipping seed.');
        return;
    }

    const fileContents = fs.readFileSync(productsFilePath, 'utf8');
    const products = JSON.parse(fileContents);

    console.log(`Seeding ${products.length} products...`);

    for (const p of products) {
        await prisma.product.upsert({
            where: { id: p.id },
            update: {
                nameEn: p.name.en,
                nameTr: p.name.tr,
                descriptionEn: p.description.en,
                descriptionTr: p.description.tr,
                price: p.price,
                category: p.category,
                stock: p.stock,
                images: JSON.stringify(p.images),
                slug: p.slug,
                colors: p.colors ? JSON.stringify(p.colors) : null,
                material: p.material || null,
            },
            create: {
                id: p.id,
                nameEn: p.name.en,
                nameTr: p.name.tr,
                descriptionEn: p.description.en,
                descriptionTr: p.description.tr,
                price: p.price,
                category: p.category,
                stock: p.stock,
                images: JSON.stringify(p.images),
                slug: p.slug,
                colors: p.colors ? JSON.stringify(p.colors) : null,
                material: p.material || null,
            },
        });
    }

    console.log('Seeding completed.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
