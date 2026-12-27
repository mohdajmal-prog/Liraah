import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/catalog";
import { ProductDetailView } from "@/components/commerce/ProductDetailView";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  ).concat(
    PRODUCTS.filter(
      (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
    )
  ).slice(0, 4);

  return <ProductDetailView product={product} relatedProducts={related} />;
}
