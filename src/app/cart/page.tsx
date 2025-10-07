"use client";

import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/footer/Footer";
import { useCart } from "@/contexts/CartContext";
import StripeCheckoutButton from "@/components/StripeCheckoutButton";
import { Minus, Plus, Trash2, ShoppingBag, CreditCard } from "lucide-react";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="pt-20 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <div className="py-16">
              <ShoppingBag size={64} className="mx-auto text-gray-300 mb-6" />
              <h1 className="text-3xl font-light text-gray-900 mb-4">
                Seu carrinho está vazio
              </h1>
              <p className="text-gray-500 mb-8">
                Adicione alguns produtos incríveis para começar sua jornada de
                cuidados!
              </p>
              <Link
                href="/products"
                className="bg-coral-500 text-white px-8 py-3 rounded-full hover:bg-coral-600 transition-all text-sm font-medium tracking-wide"
              >
                Ver Produtos
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-light text-gray-900 mb-2">
              Carrinho
            </h1>
            <p className="text-gray-500">
              {cart.items.length}{" "}
              {cart.items.length === 1 ? "produto" : "produtos"}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cart.items.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                >
                  <div className="flex space-x-4">
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="rounded-xl object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-medium text-gray-900 mb-1">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-gray-500 mb-2">
                        {item.product.category}
                      </p>
                      <div className="text-lg font-light text-coral-500">
                        R$ {item.product.price.toFixed(2).replace(".", ",")}
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-4">
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="px-3 py-2 text-gray-600 hover:text-gray-800"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="px-3 py-2 text-gray-600 hover:text-gray-800"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <div className="text-lg font-medium text-gray-900">
                        R${" "}
                        {(item.product.price * item.quantity)
                          .toFixed(2)
                          .replace(".", ",")}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex justify-between items-center pt-4">
                <button
                  onClick={clearCart}
                  className="text-gray-500 hover:text-red-500 transition-colors text-sm"
                >
                  Limpar carrinho
                </button>
                <Link
                  href="/products"
                  className="text-coral-500 hover:text-coral-600 transition-colors text-sm"
                >
                  Continuar comprando
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
                <h2 className="text-xl font-medium text-gray-900 mb-6">
                  Resumo do Pedido
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900">
                      R$ {cart.total.toFixed(2).replace(".", ",")}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Frete</span>
                    <span className="text-green-600">Grátis</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between text-lg font-medium">
                      <span className="text-gray-900">Total</span>
                      <span className="text-coral-500">
                        R$ {cart.total.toFixed(2).replace(".", ",")}
                      </span>
                    </div>
                  </div>
                </div>

                <StripeCheckoutButton className="w-full bg-coral-500 text-white px-6 py-3 rounded-full hover:bg-coral-600 transition-all text-sm font-medium tracking-wide disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2">
                  <CreditCard size={16} />
                  <span>Finalizar Compra</span>
                </StripeCheckoutButton>

                <div className="mt-4 text-xs text-gray-500 text-center">
                  <p>✓ Frete grátis para todo o Brasil</p>
                  <p>✓ Pagamento 100% seguro</p>
                  <p>✓ Garantia de 30 dias</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
