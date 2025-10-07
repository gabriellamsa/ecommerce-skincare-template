"use client";

import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

interface StripeCheckoutButtonProps {
  children: React.ReactNode;
  className?: string;
}

export default function StripeCheckoutButton({
  children,
  className,
}: StripeCheckoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { cart } = useCart();

  const handleCheckout = async () => {
    if (cart.items.length === 0) {
      alert("Seu carrinho está vazio");
      return;
    }

    setIsLoading(true);

    try {
      console.log("Iniciando checkout...");

      // Fazer requisição para API
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: cart.items,
          successUrl: `${window.location.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
          cancelUrl: `${window.location.origin}/cart`,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Erro na API");
      }

      const { sessionId, url } = await response.json();
      console.log("Session ID recebido:", sessionId);
      console.log("URL da sessão:", url);

      // Redirecionar para Stripe Checkout usando a URL da sessão
      // Baseado na documentação oficial: https://docs.stripe.com/changelog/clover/2025-09-30/remove-redirect-to-checkout
      if (url) {
        window.location.href = url;
      } else {
        throw new Error("URL da sessão não encontrada");
      }
    } catch (error) {
      console.error("Erro no checkout:", error);
      alert(
        `Erro ao processar o pagamento: ${
          error instanceof Error ? error.message : "Erro desconhecido"
        }. Tente novamente.`
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button onClick={handleCheckout} disabled={isLoading} className={className}>
      {isLoading ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
          Processando...
        </>
      ) : (
        children
      )}
    </button>
  );
}
