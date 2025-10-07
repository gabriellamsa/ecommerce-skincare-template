"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/footer/Footer";
import { useCart } from "@/contexts/CartContext";
import { useStripeCheckout } from "@/hooks/useStripeCheckout";
import { ArrowLeft, CreditCard, Shield, Truck, RefreshCw } from "lucide-react";

export default function CheckoutPage() {
  const { cart } = useCart();
  const router = useRouter();
  const { redirectToCheckout, isLoading } = useStripeCheckout();

  useEffect(() => {
    if (cart.items.length === 0) {
      router.push("/cart");
    }
  }, [cart.items.length, router]);

  if (cart.items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <div className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link
              href="/cart"
              className="inline-flex items-center text-coral-500 hover:text-coral-600 transition-colors"
            >
              <ArrowLeft size={20} className="mr-2" />
              Voltar ao carrinho
            </Link>
          </div>

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-light text-gray-900 mb-4 tracking-tight">
              Finalizar Compra
            </h1>
            <p className="text-lg text-gray-500">
              Pagamento seguro e rápido com Stripe
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Order Summary */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <h2 className="text-xl font-medium text-gray-900 mb-6">
                  Seu Pedido
                </h2>

                <div className="space-y-4 mb-6">
                  {cart.items.map((item) => (
                    <div key={item.product.id} className="flex space-x-4">
                      <div className="relative w-16 h-16 flex-shrink-0">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="rounded-lg object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-gray-500">
                          Qtd: {item.quantity}
                        </p>
                        <p className="text-sm font-medium text-coral-500">
                          R${" "}
                          {(item.product.price * item.quantity)
                            .toFixed(2)
                            .replace(".", ",")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-2">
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
                  <div className="flex justify-between text-lg font-medium pt-2 border-t border-gray-200">
                    <span className="text-gray-900">Total</span>
                    <span className="text-coral-500">
                      R$ {cart.total.toFixed(2).replace(".", ",")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Security Features */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Garantias AURA
                </h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-center">
                    <Shield size={16} className="text-green-500 mr-3" />
                    Pagamento 100% seguro com Stripe
                  </li>
                  <li className="flex items-center">
                    <Truck size={16} className="text-green-500 mr-3" />
                    Frete grátis para todo o Brasil
                  </li>
                  <li className="flex items-center">
                    <RefreshCw size={16} className="text-green-500 mr-3" />
                    Garantia de 30 dias
                  </li>
                </ul>
              </div>
            </div>

            {/* Stripe Checkout Button */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center">
                <div className="mb-6">
                  <CreditCard
                    size={48}
                    className="mx-auto text-coral-500 mb-4"
                  />
                  <h2 className="text-2xl font-light text-gray-900 mb-2">
                    Pagamento Seguro
                  </h2>
                  <p className="text-gray-500">
                    Você será redirecionado para uma página segura do Stripe
                  </p>
                </div>

                <button
                  onClick={redirectToCheckout}
                  disabled={isLoading}
                  className="w-full bg-coral-500 text-white px-8 py-4 rounded-full hover:bg-coral-600 transition-all text-lg font-medium tracking-wide disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw size={24} className="animate-spin" />
                      <span>Processando...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard size={24} />
                      <span>
                        Pagar com Stripe - R${" "}
                        {cart.total.toFixed(2).replace(".", ",")}
                      </span>
                    </>
                  )}
                </button>

                <div className="mt-6 text-xs text-gray-400">
                  <p>🔒 Seus dados estão protegidos e criptografados</p>
                  <p>💳 Aceitamos todos os cartões de crédito e débito</p>
                </div>
              </div>

              {/* What happens next */}
              <div className="bg-coral-50 rounded-2xl p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  O que acontece depois?
                </h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-coral-500 text-white rounded-full flex items-center justify-center text-xs font-medium mr-3 mt-0.5">
                      1
                    </div>
                    <div>
                      <p className="font-medium">Redirecionamento</p>
                      <p>Você será levado para a página segura do Stripe</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-coral-500 text-white rounded-full flex items-center justify-center text-xs font-medium mr-3 mt-0.5">
                      2
                    </div>
                    <div>
                      <p className="font-medium">Pagamento</p>
                      <p>Insira os dados do seu cartão de forma segura</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-coral-500 text-white rounded-full flex items-center justify-center text-xs font-medium mr-3 mt-0.5">
                      3
                    </div>
                    <div>
                      <p className="font-medium">Confirmação</p>
                      <p>Receba a confirmação do seu pedido por e-mail</p>
                    </div>
                  </div>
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
