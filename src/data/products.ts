import { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Hidratante Natural',
    price: 89.90,
    description: 'Hidratação profunda com ácido hialurônico natural e óleos essenciais. Perfeito para todos os tipos de pele.',
    image: '/skincare-product-stone-with-branches.jpg',
    ingredients: ['Ácido Hialurônico Natural', 'Óleos Essenciais', 'Vitamina E', 'Aloe Vera'],
    benefits: ['Hidratação profunda', 'Pele mais macia', 'Reduz linhas de expressão', 'Sem parabenos'],
    category: 'Hidratantes',
    inStock: true,
    stripeProductId: 'prod_TBs23d0rim09if'
  },
  {
    id: '2',
    name: 'Serum Antioxidante',
    price: 129.90,
    description: 'Proteção contra radicais livres com vitamina C natural e extratos de frutas. Pele mais jovem e radiante.',
    image: '/organic-cosmetic-product-with-dreamy-aesthetic-fresh-background.jpg',
    ingredients: ['Vitamina C Orgânica', 'Extratos de Frutas', 'Ácido Ferúlico', 'Resveratrol'],
    benefits: ['Proteção antioxidante', 'Reduz manchas', 'Estimula colágeno', 'Anti-envelhecimento'],
    category: 'Sérums',
    inStock: true,
    stripeProductId: 'prod_TBs301dmwBwgGX'
  },
  {
    id: '3',
    name: 'Kit Completo',
    price: 299.90,
    description: 'Rotina completa de cuidados com 6 produtos essenciais. Tudo que você precisa para uma pele perfeita.',
    image: '/3d-rendering-personal-care-products-fondant-pink.jpg',
    ingredients: ['Hidratante Natural', 'Serum Antioxidante', 'Água Micelar', 'Protetor Solar', 'Máscara Facial', 'Creme Hidratante'],
    benefits: ['Rotina completa', 'Economia de 20%', 'Guia de uso incluso', 'Resultados garantidos'],
    category: 'Kits',
    inStock: true,
    stripeProductId: 'prod_TBs4RUedkhTHD1'
  },
  {
    id: '4',
    name: 'Água Micelar',
    price: 69.90,
    description: 'Água micelar de limpeza suave que remove impurezas sem ressecar a pele. Ideal para qualquer tipo de pele e uso diário.',
    image: '/beauty-self-care-products-arrangement.jpg',
    ingredients: ['Água Micelar', 'Extrato de Camomila', 'Ácido Salicílico Suave', 'Glicerina'],
    benefits: ['Remove impurezas', 'Não resseca', 'Adequado para pele sensível', 'Uso diário'],
    category: 'Limpeza',
    inStock: true,
    stripeProductId: 'prod_TBs5mERDeDun1T'
  },
  {
    id: '5',
    name: 'Máscara Facial',
    price: 99.90,
    description: 'Máscara purificante com argila natural que limpa profundamente os poros e revitaliza a pele.',
    image: '/top-view-cosmetic-composition-with-wooden-spoon.jpg',
    ingredients: ['Argila Verde', 'Água de Coco', 'Extrato de Chá Verde', 'Óleo de Jojoba'],
    benefits: ['Purifica poros', 'Remove toxinas', 'Revitaliza pele', 'Efeito detox'],
    category: 'Máscaras',
    inStock: true,
    stripeProductId: 'prod_TBsIwE8lLmAZ7h'
  },
  {
    id: '6',
    name: 'Protetor Solar FPS 50',
    price: 79.90,
    description: 'Protetor solar facial com FPS 50, textura leve e proteção UVA/UVB. Perfeito para uso diário.',
    image: '/applying-spf-50-sunscreen-beach.jpg',
    ingredients: ['Filtros UV', 'Vitamina E', 'Ácido Hialurônico', 'Óxido de Zinco'],
    benefits: ['Proteção UVA/UVB', 'Textura leve', 'Não oleoso', 'Resistente à água'],
    category: 'Proteção Solar',
    inStock: true,
    stripeProductId: 'prod_TBsJxUe9xtsWAv'
  },
  {
    id: '7',
    name: 'Eye Patch Hidratante',
    price: 79.90,
    description: 'Patches hidratantes para a área dos olhos que reduzem olheiras, inchaço e linhas finas. Aplicação fácil e efeito refrescante.',
    image: '/beautiful-young-woman-using-face-care-product.jpg',
    ingredients: ['Ácido Hialurônico', 'Cafeína', 'Vitamina K', 'Extrato de Pepino'],
    benefits: ['Reduz olheiras', 'Diminui inchaço', 'Hidrata a área dos olhos', 'Textura refrescante'],
    category: 'Cuidados com os Olhos',
    inStock: true,
    stripeProductId: 'prod_TBsXW9SGp7PefK'
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};
