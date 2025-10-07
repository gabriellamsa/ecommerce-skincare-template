"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart } from "lucide-react";

export default function Navigation() {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-xl z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-14 sm:h-16 lg:h-20">
          <div className="flex items-center">
            <Link
              href="/"
              className="text-xl sm:text-2xl font-light text-gray-900 tracking-tight"
            >
              AURA
            </Link>
          </div>
          <div className="hidden md:flex space-x-6 lg:space-x-8">
            <Link
              href="/products"
              className="text-gray-600 hover:text-coral-500 transition-colors text-sm font-medium tracking-wide"
            >
              Produtos
            </Link>
            <Link
              href="/#sobre"
              className="text-gray-600 hover:text-coral-500 transition-colors text-sm font-medium tracking-wide"
            >
              Sobre
            </Link>
            <Link
              href="/#depoimentos"
              className="text-gray-600 hover:text-coral-500 transition-colors text-sm font-medium tracking-wide"
            >
              Depoimentos
            </Link>
            <Link
              href="/#contato"
              className="text-gray-600 hover:text-coral-500 transition-colors text-sm font-medium tracking-wide"
            >
              Contato
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/cart"
              className="relative bg-coral-500 text-white px-3 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full hover:bg-coral-600 transition-all text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap flex items-center space-x-2"
            >
              <ShoppingCart size={16} />
              <span>Carrinho</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
