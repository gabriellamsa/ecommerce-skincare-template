import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-09-30.clover',
});

export async function POST(request: NextRequest) {
  try {
    console.log('=== INÍCIO DA API CHECKOUT ===');
    
    const { items, successUrl, cancelUrl } = await request.json();
    console.log('Dados recebidos:', { items, successUrl, cancelUrl });

    // Verificar se as chaves do Stripe estão configuradas
    if (!process.env.STRIPE_SECRET_KEY) {
      console.error('STRIPE_SECRET_KEY não configurada');
      return NextResponse.json(
        { error: 'Stripe não configurado' },
        { status: 500 }
      );
    }

    console.log('STRIPE_SECRET_KEY configurada:', process.env.STRIPE_SECRET_KEY.substring(0, 10) + '...');

    // Usar abordagem baseada no exemplo oficial do Stripe
    console.log('Criando line items com price_data...');
    
    // Detectar o domínio automaticamente baseado no request
    const protocol = request.headers.get('x-forwarded-proto') || 'http';
    const host = request.headers.get('host') || 'localhost:3000';
    const YOUR_DOMAIN = process.env.NEXT_PUBLIC_BASE_URL || `${protocol}://${host}`;
    console.log('YOUR_DOMAIN:', YOUR_DOMAIN);
    
    const lineItems = items.map((item: { product: { id: string; name: string; description: string; image: string; price: number; stripeProductId?: string }; quantity: number }) => {
      console.log('Processando produto:', item.product.name);
      console.log('Stripe Product ID:', item.product.stripeProductId);
      
      // Se o produto tem um ID do Stripe, usar o produto existente
      if (item.product.stripeProductId) {
        // Os IDs fornecidos são product_id, não price_id
        // Para usar product_id existente, precisamos criar um price_data com product_data
        const imageUrl = item.product.image.startsWith('http') 
          ? item.product.image 
          : `${YOUR_DOMAIN}${item.product.image}`;
        
        return {
          price_data: {
            currency: 'brl',
            product_data: {
              name: item.product.name,
              description: item.product.description,
              images: [imageUrl],
              metadata: {
                auraId: item.product.id,
                stripeProductId: item.product.stripeProductId,
              },
            },
            unit_amount: Math.round(item.product.price * 100), // Converter para centavos
          },
          quantity: item.quantity,
        };
      }
      
      // Fallback: criar produto dinamicamente (para produtos sem stripeProductId)
      const imageUrl = item.product.image.startsWith('http') 
        ? item.product.image 
        : `${YOUR_DOMAIN}${item.product.image}`;
      
      console.log('Criando produto dinamicamente para:', item.product.name);
      console.log('Imagem:', imageUrl);
      
      return {
        price_data: {
          currency: 'brl',
          product_data: {
            name: item.product.name,
            description: item.product.description,
            images: [imageUrl],
            metadata: {
              auraId: item.product.id,
            },
          },
          unit_amount: Math.round(item.product.price * 100),
        },
        quantity: item.quantity,
      };
    });
    
    console.log('Line items criados:', lineItems);

    // Criar sessão de checkout
    console.log('Criando sessão de checkout no Stripe...');
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: successUrl || `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/cart`,
      metadata: {
        orderId: `AURA-${Date.now()}`,
      },
      // Configurações simplificadas - apenas cartão e email
      customer_creation: 'always',
      locale: 'pt-BR',
    });

    console.log('Sessão criada com sucesso:', session.id);
    console.log('URL da sessão:', session.url);
    return NextResponse.json({ 
      sessionId: session.id,
      url: session.url 
    });
  } catch (error) {
    console.error('=== ERRO NA API CHECKOUT ===');
    console.error('Tipo do erro:', typeof error);
    console.error('Mensagem do erro:', error instanceof Error ? error.message : error);
    console.error('Stack do erro:', error instanceof Error ? error.stack : 'N/A');
    console.error('Erro completo:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
