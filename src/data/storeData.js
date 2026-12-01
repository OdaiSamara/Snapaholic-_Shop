export const categories = [
  { id: 'perfume', title: 'Fragrance', description: 'Distinctive scents', image: '/assets/02_category_perfumes.png', tone: 'perfume' },
  { id: 'makeup', title: 'Makeup', description: 'Beauty essentials', image: '/assets/03_category_makeup.png', tone: 'makeup' },
  { id: 'haircare', title: 'Haircare', description: 'Care and styling', image: '/assets/04_category_haircare.png', tone: 'hair' },
  { id: 'skincare', title: 'Skincare', description: 'Everyday skincare', image: '/assets/05_category_skincare.png', tone: 'skin' },
  { id: 'limited', title: 'Limited Editions', description: 'Limited-time picks', image: '/assets/06_category_limited_editions.png', tone: 'limited' },
]

export const products = [
  { id: 1, brand: 'Mielle', name: 'Lipstick Set', price: 18, originalPrice: 24, image: '/assets/07_product_mielle.png', category: 'makeup', kind: 'best' },
  { id: 2, brand: 'Chanel', name: 'Chanel Perfume', price: 120, image: '/assets/08_product_chanel.png', category: 'perfume', kind: 'best' },
  { id: 3, brand: 'The Ordinary', name: 'Hyaluronic Acid Serum', price: 12, image: '/assets/09_product_the_ordinary.png', category: 'skincare', kind: 'new', bestseller: true },
  { id: 4, brand: 'Huda Beauty', name: 'Eyeshadow Palette', price: 40, image: '/assets/10_product_huda_beauty.png', category: 'makeup', kind: 'new', bestseller: true },
  { id: 5, brand: 'hair', name: 'Care and styling', price: 35, image: '/assets/04_product_haircare.png', category: 'haircare', kind: 'new' },
]

export const brands = [
  { name: 'Huda Beauty', image: '/assets/11_brand_huda_beauty.png' },
  { name: 'Charlotte Tilbury', image: '/assets/12_brand_charlotte_tilbury.png' },
  { name: 'Tarte', image: '/assets/13_brand_tarte.png' },
  { name: 'The Ordinary', image: '/assets/14_brand_the_ordinary.png' },
  { name: 'Mielle', image: '/assets/15_brand_mielle.png' },
  { name: 'Anastasia Beverly Hills', image: '/assets/16_brand_anastasia.png' },
  { name: 'Kayali', image: '/assets/17_brand_kayali.png' },
  { name: 'Rare Beauty', image: '/assets/18_brand_rare_beauty.png' },
]

export const faqs = [
  { question: 'Are your products authentic?', answer: 'Yes, all our products are 100% authentic and sourced from trusted distributors.' },
  { question: 'How long does delivery take?', answer: 'Delivery usually takes 2–5 days within Lebanon.' },
  { question: 'What is your return policy?', answer: 'Contact our customer care team and we’ll be happy to help with returns.' },
  { question: 'Can I pay on delivery?', answer: 'Yes, cash on delivery is available across Lebanon.' },
]
