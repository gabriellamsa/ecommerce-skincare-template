"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/footer/Footer";
import { getProductById } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart, ArrowLeft, Check } from "lucide-react";

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  const product = getProductById(productId);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="pt-20 pb-16 text-center">
          <h1 className="text-4xl font-light text-gray-900 mb-4">
            Produto não encontrado
          </h1>
          <Link
            href="/products"
            className="text-coral-500 hover:text-coral-600"
          >
            Voltar para produtos
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Breadcrumb */}
      <div className="pt-20 pb-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-coral-500">
              Início
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-coral-500">
              Produtos
            </Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="relative">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-900 mb-4 tracking-tight">
                  {product.name}
                </h1>
                <p className="text-lg text-gray-500 font-light leading-relaxed mb-6">
                  {product.description}
                </p>
                <div className="text-4xl font-light text-coral-500 mb-2">
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </div>
                <p className="text-sm text-gray-400 mb-8">
                  ou 3x de R$ {(product.price / 3).toFixed(2).replace(".", ",")}{" "}
                  sem juros
                </p>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <label className="text-sm font-medium text-gray-700">
                    Quantidade:
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 text-gray-600 hover:text-gray-800"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 text-gray-600 hover:text-gray-800"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={addedToCart}
                    className={`flex-1 bg-coral-500 text-white px-8 py-4 rounded-full hover:bg-coral-600 transition-all text-sm font-medium tracking-wide flex items-center justify-center space-x-2 ${
                      addedToCart ? "opacity-75 cursor-not-allowed" : ""
                    }`}
                  >
                    {addedToCart ? (
                      <>
                        <Check size={20} />
                        <span>Adicionado!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={20} />
                        <span>Adicionar ao Carrinho</span>
                      </>
                    )}
                  </button>
                  <Link
                    href="/cart"
                    className="flex-1 bg-gray-100 text-gray-700 px-8 py-4 rounded-full hover:bg-gray-200 transition-all text-sm font-medium tracking-wide text-center"
                  >
                    Ver Carrinho
                  </Link>
                </div>
              </div>

              {/* Product Details */}
              <div className="space-y-8 pt-8 border-t border-gray-200">
                <div>
                  <h3 className="text-xl font-medium text-gray-900 mb-4">
                    Ingredientes
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {product.ingredients.map((ingredient, index) => (
                      <div
                        key={index}
                        className="flex items-center text-sm text-gray-600"
                      >
                        <div className="w-2 h-2 bg-coral-400 rounded-full mr-3"></div>
                        <span>{ingredient}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-gray-900 mb-4">
                    Benefícios
                  </h3>
                  <div className="space-y-2">
                    {product.benefits.map((benefit, index) => (
                      <div
                        key={index}
                        className="flex items-center text-sm text-gray-600"
                      >
                        <div className="w-2 h-2 bg-coral-400 rounded-full mr-3"></div>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Products */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            href="/products"
            className="inline-flex items-center text-coral-500 hover:text-coral-600 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Voltar para todos os produtos
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
