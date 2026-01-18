import { fetchProductById } from "@/lib/api";
import { notFound } from "next/navigation";
import { ProductDetailsClient } from "@/components/ProductDetailsClient";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const productId = parseInt(id, 10);

  if (isNaN(productId)) {
    notFound();
  }

  try {
    const product = await fetchProductById(productId);
    return <ProductDetailsClient product={product} />;
  } catch (error) {
    notFound();
  }
}
