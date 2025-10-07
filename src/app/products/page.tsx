"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/footer/Footer";
import { products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart } from "lucide-react";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const { addToCart } = useCart();

  const categories = [
    "Todos",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  const filteredProducts =
    selectedCategory === "Todos"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-coral-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 mb-6 tracking-tight">
              Nossos Produtos
            </h1>
            <p className="text-lg sm:text-xl text-gray-500 font-light max-w-2xl mx-auto">
              Cuidados essenciais para uma pele radiante e saudável
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-coral-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-coral-100 hover:text-coral-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group">
                <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100">
                  <div className="relative mb-6 sm:mb-8">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl sm:rounded-2xl">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-4 sm:space-y-6">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-light text-gray-900 mb-2 sm:mb-3 tracking-tight">
                        {product.name}
                      </h3>
                      <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-light mb-3 sm:mb-4">
                        {product.description}
                      </p>
                      <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-400">
                        {product.benefits.slice(0, 3).map((benefit, index) => (
                          <div key={index} className="flex items-center">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-coral-400 rounded-full mr-2 sm:mr-3"></div>
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="pt-4 sm:pt-6 border-t border-gray-100">
                      {/* Preço */}
                      <div className="mb-4">
                        <span className="text-2xl sm:text-3xl font-light text-coral-500">
                          R$ {product.price.toFixed(2).replace(".", ",")}
                        </span>
                        <p className="text-xs sm:text-sm text-gray-400 mt-1">
                          ou 3x de R${" "}
                          {(product.price / 3).toFixed(2).replace(".", ",")}
                        </p>
                      </div>

                      {/* Botões */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                          href={`/product/${product.id}`}
                          className="flex-1 bg-gray-100 text-gray-700 px-4 py-3 rounded-full hover:bg-gray-200 transition-all text-sm font-medium tracking-wide text-center"
                        >
                          Ver Detalhes
                        </Link>
                        <button
                          onClick={() => addToCart(product)}
                          className="flex-1 bg-coral-500 text-white px-4 py-3 rounded-full hover:bg-coral-600 transition-all text-sm font-medium tracking-wide flex items-center justify-center space-x-2"
                        >
                          <ShoppingCart size={16} />
                          <span>Comprar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
