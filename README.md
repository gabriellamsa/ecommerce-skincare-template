# E-commerce Skincare Template

Template completo de e-commerce para produtos de skincare desenvolvido com Next.js 15, TypeScript e integração Stripe. Perfeito para sites pessoais de vendas de produtos de beleza e cuidados com a pele.

## 🚀 Funcionalidades Implementadas

### 🛒 **Sistema de E-commerce Completo**

- **Catálogo de Produtos**: 7 produtos de skincare com descrições detalhadas
- **Carrinho de Compras**: Gerenciamento de estado com Context API
- **Checkout Seguro**: Integração completa com Stripe para pagamentos
- **Páginas de Produto**: Detalhes individuais com ingredientes e benefícios
- **Página de Sucesso**: Confirmação de compra após pagamento

### 🎨 **Interface e Design**

- **Design Responsivo**: Mobile-first com Tailwind CSS
- **Paleta Coral Pastel**: Tema moderno e elegante
- **Componentes Modulares**: Arquitetura escalável e reutilizável
- **Navegação Intuitiva**: Menu responsivo e user-friendly

### 🔧 **Funcionalidades Técnicas**

- **Context API**: Gerenciamento global do carrinho
- **Hooks Customizados**: useStripeCheckout para integração de pagamento
- **API Routes**: Endpoint `/api/checkout` para processamento de pedidos
- **TypeScript**: Tipagem completa para maior confiabilidade
- **SEO Otimizado**: Meta tags e estrutura semântica

## 🛠️ Stack Tecnológica

### **Frontend**

- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **React 19** - Biblioteca de interface

### **Backend & Integrações**

- **Stripe** - Processamento de pagamentos
- **API Routes** - Endpoints para checkout
- **Context API** - Gerenciamento de estado

### **Ferramentas de Desenvolvimento**

- **ESLint** - Linting de código
- **PostCSS** - Processamento de CSS
- **Lucide React** - Ícones modernos

## 📦 Produtos Incluídos

O template inclui 7 produtos de skincare prontos para uso:

1. **Hidratante Natural** - R$ 89,90
2. **Sérum Antioxidante** - R$ 129,90
3. **Kit Completo** - R$ 299,90
4. **Água Micelar** - R$ 69,90
5. **Máscara Facial** - R$ 99,90
6. **Protetor Solar FPS 50** - R$ 79,90
7. **Eye Patch Hidratante** - R$ 79,90

Cada produto inclui: descrição, ingredientes, benefícios, categoria e status de estoque.

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+
- Conta Stripe (para pagamentos)

### Instalação

```bash
# Clone o repositório
git clone [url-do-repositorio]

# Instale as dependências
npm install
```

### Configuração do Stripe

1. Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

2. Obtenha suas chaves no [Stripe Dashboard](https://dashboard.stripe.com)

### Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

### Build para Produção

```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── api/checkout/        # API route para Stripe
│   ├── cart/                # Página do carrinho
│   ├── checkout/            # Página de checkout
│   ├── product/[id]/       # Páginas de produto
│   ├── products/            # Catálogo de produtos
│   └── success/             # Página de sucesso
├── components/
│   ├── Navigation.tsx       # Navegação principal
│   ├── PaymentForm.tsx     # Formulário de pagamento
│   ├── StripeCheckoutButton.tsx # Botão de checkout
│   └── sections/           # Seções da landing page
├── contexts/
│   └── CartContext.tsx     # Context do carrinho
├── hooks/
│   └── useStripeCheckout.ts # Hook para Stripe
├── data/
│   └── products.ts         # Dados dos produtos
└── types/
    ├── product.ts          # Tipos de produto
    └── stripe.d.ts         # Tipos do Stripe
```

## 🎯 Para Que Serve

Este template foi desenvolvido especificamente para:

- **Sites Pessoais de Vendas**: Ideal para influencers, consultoras de beleza e vendedores independentes
- **E-commerce de Skincare**: Focado no nicho de produtos de cuidados com a pele
- **Landing Pages de Produtos**: Páginas de conversão para vendas diretas
- **Projetos de Beleza**: Sites para marcas de cosméticos e skincare

## 🚀 Deploy

### Vercel (Recomendado)

```bash
# Deploy automático com Vercel
npx vercel
```

### Configuração de Produção

1. Configure as variáveis de ambiente no painel do Vercel
2. Use as chaves de produção do Stripe
3. Configure o domínio personalizado

## 🔧 Personalização

### Alterando Produtos

Edite o arquivo `src/data/products.ts` para:

- Adicionar novos produtos
- Modificar preços e descrições
- Alterar categorias

### Customizando Design

- **Cores**: Modifique a paleta no `tailwind.config.js`
- **Componentes**: Edite os arquivos em `src/components/sections/`
- **Layout**: Personalize `src/app/layout.tsx`

## 📈 Performance

- **Next.js 15**: Performance otimizada com App Router
- **Stripe**: Checkout seguro e rápido
- **Responsivo**: Mobile-first design
- **SEO**: Meta tags otimizadas

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

**Template desenvolvido para facilitar a criação de sites de vendas de produtos de skincare** 🧴✨
