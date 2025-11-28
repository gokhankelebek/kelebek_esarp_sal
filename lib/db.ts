import prisma from './prisma';

export type LocalizedString = {
  en: string;
  tr: string;
};

export type Product = {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  price: number;
  category: 'Scarf' | 'Shawl'; // Prisma returns string, we cast
  stock: number;
  images: string[];
  slug: string;
  colors?: string[];
  material?: string;
};

// Helper to map Prisma result to Product type
function mapPrismaProduct(p: any): Product {
  return {
    id: p.id,
    name: { en: p.nameEn, tr: p.nameTr },
    description: { en: p.descriptionEn, tr: p.descriptionTr },
    price: p.price,
    category: p.category as 'Scarf' | 'Shawl',
    stock: p.stock,
    images: JSON.parse(p.images),
    slug: p.slug,
    colors: p.colors ? JSON.parse(p.colors) : [],
    material: p.material || undefined,
  };
}

export async function getProducts(): Promise<Product[]> {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });
  return products.map(mapPrismaProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const product = await prisma.product.findUnique({
    where: { slug }
  });
  return product ? mapPrismaProduct(product) : undefined;
}

export async function saveProduct(product: Product): Promise<void> {
  await prisma.product.upsert({
    where: { id: product.id },
    update: {
      nameEn: product.name.en,
      nameTr: product.name.tr,
      descriptionEn: product.description.en,
      descriptionTr: product.description.tr,
      price: product.price,
      category: product.category,
      stock: product.stock,
      images: JSON.stringify(product.images),
      slug: product.slug,
      colors: product.colors ? JSON.stringify(product.colors) : null,
      material: product.material || null,
    },
    create: {
      id: product.id,
      nameEn: product.name.en,
      nameTr: product.name.tr,
      descriptionEn: product.description.en,
      descriptionTr: product.description.tr,
      price: product.price,
      category: product.category,
      stock: product.stock,
      images: JSON.stringify(product.images),
      slug: product.slug,
      colors: product.colors ? JSON.stringify(product.colors) : null,
      material: product.material || null,
    },
  });
}

export async function deleteProduct(id: string): Promise<void> {
  await prisma.product.delete({
    where: { id }
  });
}
