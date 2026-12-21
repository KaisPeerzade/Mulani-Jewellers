import { useEffect, useState } from 'react'
import { demoCategories, demoProducts } from '../data/demo'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import type { Category, Product } from '../types'

export function useCatalogue() {
  const [products, setProducts] = useState<Product[]>(isSupabaseConfigured ? [] : demoProducts)
  const [categories, setCategories] = useState<Category[]>(isSupabaseConfigured ? [] : demoCategories)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState('')

  useEffect(() => {
    const client = supabase
    if (!client) return
    let active = true
    const load = async () => {
      setLoading(true)
      const [{ data: productData, error: productError }, { data: categoryData, error: categoryError }] =
        await Promise.all([
          client.from('products').select('*, category:categories(*), images:product_images(*)').order('created_at', { ascending: false }),
          client.from('categories').select('*').order('name'),
        ])
      if (!active) return
      if (productError || categoryError) {
        setError('The catalogue could not be loaded. Please try again.')
      } else {
        setProducts((productData || []) as Product[])
        setCategories((categoryData || []) as Category[])
      }
      setLoading(false)
    }
    void load()
    return () => { active = false }
  }, [])

  return { products, categories, loading, error }
}
