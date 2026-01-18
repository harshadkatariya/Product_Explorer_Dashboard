"use client";

import { Product } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { isFavorite, toggleFavorite } from "@/lib/favorites";
import { useCart } from "@/lib/cart";

interface ProductDetailsClientProps {
  product: Product;
}

export function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const [favorited, setFavorited] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    setFavorited(isFavorite(product.id));
  }, [product.id]);

  const handleFavoriteClick = () => {
    toggleFavorite(product.id);
    setFavorited(!favorited);
  };

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Products
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            <div className="relative h-96 w-full bg-gray-100 rounded-lg">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain p-8"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium capitalize mb-2">
                    {product.category}
                  </span>
                  <h1 className="text-3xl font-bold text-gray-800 mb-4">
                    {product.title}
                  </h1>
                </div>
                <button
                  onClick={handleFavoriteClick}
                  className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors ml-4"
                  aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
                >
                  <svg
                    className={`w-6 h-6 ${
                      favorited ? "text-red-500 fill-current" : "text-gray-400"
                    }`}
                    fill={favorited ? "currentColor" : "none"}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <p className="text-4xl font-bold text-blue-600 mb-2">
                  ${product.price.toFixed(2)}
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-semibold">Rating:</span>
                  <span>{product.rating.rate}</span>
                  <span className="text-yellow-500">★</span>
                  <span className="text-gray-400">
                    ({product.rating.count} reviews)
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">
                  Description
                </h2>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              <button
                onClick={handleAddToCart}
                className="mt-auto px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
