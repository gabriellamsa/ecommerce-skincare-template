'use client';

import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { STRIPE_PUBLISHABLE_KEY } from '@/lib/stripe';

export const useStripeCheckout = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { cart } = useCart();

  const redirectToCheckout = async () => {
    if (cart.items.length === 0) {
      alert('Seu carrinho está vazio');
      return;
    }

    setIsLoading(true);

    try {
      console.log('Enviando dados para API:', {
        items: cart.items,
        successUrl: `${window.location.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${window.location.origin}/cart`,
      });

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart.items,
          successUrl: `${window.location.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
          cancelUrl: `${window.location.origin}/cart`,
        }),
      });

      console.log('Resposta da API:', response.status, response.statusText);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Erro da API:', errorData);
        throw new Error(errorData.error || 'Erro na API');
      }

      const data = await response.json();
      console.log('Dados recebidos:', data);

      if (data.sessionId) {
        // Redirecionar para o Stripe Checkout usando URL direta
        console.log('Redirecionando para Stripe Checkout:', data.sessionId);
        console.log('Chave pública do Stripe:', STRIPE_PUBLISHABLE_KEY);
        
        // Usar redirecionamento direto para o Stripe Checkout
        // A URL correta é: https://checkout.stripe.com/pay/{session_id}
        window.location.href = `https://checkout.stripe.com/pay/${data.sessionId}`;
      } else {
        throw new Error('No session ID received');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert(`Erro ao processar o pagamento: ${error instanceof Error ? error.message : 'Erro desconhecido'}. Tente novamente.`);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    redirectToCheckout,
    isLoading,
  };
};
