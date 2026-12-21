import type { Category, Product } from '../types'

export const demoCategories: Category[] = [
  { id: 'cat-necklaces', name: 'Necklaces', slug: 'necklaces' },
  { id: 'cat-earrings', name: 'Earrings', slug: 'earrings' },
  { id: 'cat-bangles', name: 'Bangles', slug: 'bangles' },
  { id: 'cat-rings', name: 'Rings', slug: 'rings' },
]

const image = (seed: string) =>
  `https://images.unsplash.com/photo-${seed}?auto=format&fit=crop&w=900&q=85`

export const demoProducts: Product[] = [
  {
    id: 'demo-1', name: 'Demo - Temple Necklace', slug: 'temple-necklace',
    description: 'Demo sample: a refined 1-gram gold-coated necklace inspired by traditional temple motifs.',
    category_id: 'cat-necklaces', availability_status: 'available',
    is_featured: true, is_new_arrival: true,
    created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
    category: demoCategories[0],
    images: [{ id: 'img-1', product_id: 'demo-1', image_url: image('1617038220319-276d3cfab638'), storage_path: '', display_order: 0 }],
  },
  {
    id: 'demo-2', name: 'Demo - Pearl Drop Earrings', slug: 'pearl-drop-earrings',
    description: 'Demo sample: elegant gold-coated drop earrings with a graceful pearl finish.',
    category_id: 'cat-earrings', availability_status: 'available',
    is_featured: true, is_new_arrival: false,
    created_at: '2026-01-02T00:00:00Z', updated_at: '2026-01-02T00:00:00Z',
    category: demoCategories[1],
    images: [{ id: 'img-2', product_id: 'demo-2', image_url: image('1535632066927-ab7c9ab60908'), storage_path: '', display_order: 0 }],
  },
  {
    id: 'demo-3', name: 'Demo - Classic Gold Bangles', slug: 'classic-gold-bangles',
    description: 'Demo sample: a polished pair of gold-coated bangles for everyday elegance.',
    category_id: 'cat-bangles', availability_status: 'out_of_stock',
    is_featured: false, is_new_arrival: true,
    created_at: '2026-01-03T00:00:00Z', updated_at: '2026-01-03T00:00:00Z',
    category: demoCategories[2],
    images: [{ id: 'img-3', product_id: 'demo-3', image_url: image('1605100804763-247f67b3557e'), storage_path: '', display_order: 0 }],
  },
]
