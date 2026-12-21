export type Availability = 'available' | 'out_of_stock'

export interface Category {
  id: string
  name: string
  slug: string
  description?: string | null
  image_url?: string | null
}

export interface ProductImage {
  id: string
  product_id: string
  image_url: string
  storage_path: string
  display_order: number
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  category_id: string
  availability_status: Availability
  is_featured: boolean
  is_new_arrival: boolean
  created_at: string
  updated_at: string
  category?: Category
  images?: ProductImage[]
}

export interface SiteSettings {
  business_name: string
  business_address: string
  business_description: string
  whatsapp_number: string
  instagram_url: string
  logo_url?: string | null
}
