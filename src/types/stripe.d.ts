// Declaração de tipos para Stripe
declare module '@stripe/stripe-js' {
  interface Stripe {
    redirectToCheckout(options: {
      sessionId: string;
    }): Promise<{ error?: { message: string } }>;
  }
}
