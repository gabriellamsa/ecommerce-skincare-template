// Configuração do Stripe para o frontend
export const STRIPE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

if (!STRIPE_PUBLISHABLE_KEY) {
  throw new Error('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY não está configurada no arquivo .env.local');
}

console.log('Stripe Publishable Key carregada:', STRIPE_PUBLISHABLE_KEY ? 'Sim' : 'Não');
