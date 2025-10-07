"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/footer/Footer";
import { useCart } from "@/contexts/CartContext";
import { Check, Package, Truck, Mail } from "lucide-react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [orderNumber, setOrderNumber] = useState<string>("");
  const { clearCart } = useCart();

  useEffect(() => {
    // Limpar o carrinho quando a página de sucesso for carregada
    clearCart();
    console.log("Carrinho limpo após compra aprovada");
  }, []); // Removido clearCart das dependências para evitar loop infinito

  useEffect(() => {
    if (sessionId) {
      // Em uma implementação real, você buscaria os detalhes da sessão do Stripe
      // const session = await stripe.checkout.sessions.retrieve(sessionId);
      setOrderNumber(`AURA-${sessionId.slice(-6)}`);
    } else {
      // Gerar número do pedido baseado no timestamp atual (apenas no cliente)
      setOrderNumber(`AURA-${Date.now().toString().slice(-6)}`);
    }
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <div className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Success Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-green-500" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-light text-gray-900 mb-4 tracking-tight">
              Pedido Confirmado!
            </h1>
            <p className="text-lg text-gray-500 mb-2">
              Obrigada por escolher a AURA para cuidar da sua pele
            </p>
            <p className="text-sm text-gray-400">
              Número do pedido:{" "}
              <span className="font-medium text-gray-900">
                {orderNumber || "Carregando..."}
              </span>
            </p>
          </div>

          {/* Order Timeline */}
          <div className="bg-gray-50 rounded-2xl p-8 mb-12">
            <h2 className="text-xl font-medium text-gray-900 mb-6 text-center">
              Status do Pedido
            </h2>
            <div className="flex justify-center">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <Check size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      Pagamento Aprovado
                    </h3>
                    <p className="text-sm text-gray-500">
                      Seu pagamento foi processado com sucesso
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-coral-500 rounded-full flex items-center justify-center">
                    <Package size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      Preparando Pedido
                    </h3>
                    <p className="text-sm text-gray-500">
                      Seus produtos estão sendo preparados com carinho
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                    <Truck size={20} className="text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-500">Enviado</h3>
                    <p className="text-sm text-gray-400">
                      Você receberá o código de rastreamento por e-mail
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <Mail size={24} className="text-coral-500 mr-3" />
                <h3 className="text-lg font-medium text-gray-900">
                  Confirmação por E-mail
                </h3>
              </div>
              <p className="text-gray-500 text-sm">
                Enviamos todos os detalhes do seu pedido para o e-mail
                cadastrado. Verifique sua caixa de entrada e spam.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <Truck size={24} className="text-coral-500 mr-3" />
                <h3 className="text-lg font-medium text-gray-900">
                  Rastreamento
                </h3>
              </div>
              <p className="text-gray-500 text-sm">
                Em até 24h você receberá o código de rastreamento para
                acompanhar sua entrega em tempo real.
              </p>
            </div>
          </div>

          {/* Product Recommendations */}
          <div className="bg-gradient-to-br from-coral-50 to-white rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-light text-gray-900 mb-6 text-center">
              Continue Cuidando da Sua Pele
            </h2>
            <p className="text-gray-500 text-center mb-8">
              Descubra outros produtos que podem complementar sua rotina de
              cuidados
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <Image
                  src="/skincare-product-stone-with-branches.jpg"
                  alt="Produto recomendado"
                  width={200}
                  height={200}
                  className="rounded-lg w-full h-32 object-cover mb-3"
                />
                <h3 className="font-medium text-gray-900 mb-1">
                  Serum Vitamina C
                </h3>
                <p className="text-sm text-gray-500 mb-2">
                  Para uma pele mais radiante
                </p>
                <p className="text-coral-500 font-medium">R$ 89,90</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <Image
                  src="/organic-cosmetic-product-with-dreamy-aesthetic-fresh-background.jpg"
                  alt="Produto recomendado"
                  width={200}
                  height={200}
                  className="rounded-lg w-full h-32 object-cover mb-3"
                />
                <h3 className="font-medium text-gray-900 mb-1">
                  Máscara Hidratante
                </h3>
                <p className="text-sm text-gray-500 mb-2">
                  Hidratação profunda
                </p>
                <p className="text-coral-500 font-medium">R$ 69,90</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <Image
                  src="/3d-rendering-personal-care-products-fondant-pink.jpg"
                  alt="Produto recomendado"
                  width={200}
                  height={200}
                  className="rounded-lg w-full h-32 object-cover mb-3"
                />
                <h3 className="font-medium text-gray-900 mb-1">Kit Completo</h3>
                <p className="text-sm text-gray-500 mb-2">Rotina completa</p>
                <p className="text-coral-500 font-medium">R$ 199,90</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="text-center space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="inline-block bg-coral-500 text-white px-8 py-3 rounded-full hover:bg-coral-600 transition-all text-sm font-medium tracking-wide"
              >
                Continuar Comprando
              </Link>
              <Link
                href="/"
                className="inline-block border border-coral-500 text-coral-500 px-8 py-3 rounded-full hover:bg-coral-500 hover:text-white transition-all text-sm font-medium tracking-wide"
              >
                Voltar ao Início
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
