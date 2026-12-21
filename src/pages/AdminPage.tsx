import imageCompression from 'browser-image-compression'
import { LogOut, PackagePlus, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { PageMeta } from '../components/PageMeta'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { slugify } from '../lib/utils'
import type { Category, Product } from '../types'

const emptyProduct = {
  name: '', price: '', description: '', category_id: '',
  availability_status: 'available', is_featured: false, is_new_arrival: false,
}

export function AdminPage() {
  const [session, setSession] = useState<any>(undefined)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [form, setForm] = useState(emptyProduct)
  const [editing, setEditing] = useState<string | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, value) => setSession(value))
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session || !supabase) return
    void load()
  }, [session])

  async function load() {
    if (!supabase) return
    const [p, c] = await Promise.all([
      supabase.from('products').select('*, category:categories(*), images:product_images(*)').order('created_at', { ascending: false }),
      supabase.from('categories').select('*').order('name'),
    ])
    setProducts((p.data || []) as Product[])
    setCategories((c.data || []) as Category[])
  }

  const login = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) return
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setMessage(error ? error.message : '')
  }

  const saveProduct = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) return
    setUploading(true)
    setMessage('')
    const payload = {
      name: form.name.trim(),
      slug: slugify(form.name),
      description: form.description.trim(),
      price: Number(form.price),
      category_id: form.category_id,
      availability_status: form.availability_status,
      is_featured: form.is_featured,
      is_new_arrival: form.is_new_arrival,
    }
    if (!payload.name || !payload.category_id || payload.price <= 0) {
      setMessage('Please enter a name, valid price and category.')
      setUploading(false)
      return
    }
    const query = editing
      ? supabase.from('products').update(payload).eq('id', editing).select().single()
      : supabase.from('products').insert(payload).select().single()
    const { data: product, error } = await query
    if (error || !product) {
      setMessage(error?.message || 'Could not save the product.')
      setUploading(false)
      return
    }
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 8 * 1024 * 1024) {
        setMessage('Each image must be JPEG, PNG or WebP and under 8 MB.')
        continue
      }
      const compressed = await imageCompression(file, { maxSizeMB: 1.2, maxWidthOrHeight: 1600, useWebWorker: true })
      const path = `${product.id}/${Date.now()}-${i}-${file.name.replace(/[^a-zA-Z0-9.]/g, '-')}`
      const { error: uploadError } = await supabase.storage.from('product-images').upload(path, compressed, { upsert: false })
      if (uploadError) {
        setMessage(uploadError.message)
        continue
      }
      const { data } = supabase.storage.from('product-images').getPublicUrl(path)
      await supabase.from('product_images').insert({
        product_id: product.id, image_url: data.publicUrl, storage_path: path, display_order: i,
      })
    }
    setForm(emptyProduct)
    setFiles([])
    setEditing(null)
    setUploading(false)
    setMessage('Product saved.')
    await load()
  }

  const edit = (product: Product) => {
    setEditing(product.id)
    setForm({
      name: product.name, price: String(product.price), description: product.description,
      category_id: product.category_id, availability_status: product.availability_status,
      is_featured: product.is_featured, is_new_arrival: product.is_new_arrival,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const remove = async (product: Product) => {
    if (!supabase || !window.confirm(`Delete ${product.name}?`)) return
    const paths = product.images?.map(i => i.storage_path).filter(Boolean) || []
    if (paths.length) await supabase.storage.from('product-images').remove(paths)
    const { error } = await supabase.from('products').delete().eq('id', product.id)
    setMessage(error ? error.message : 'Product deleted.')
    await load()
  }

  const addCategory = async () => {
    if (!supabase) return
    const name = window.prompt('Category name')
    if (!name?.trim()) return
    const { error } = await supabase.from('categories').insert({ name: name.trim(), slug: slugify(name) })
    setMessage(error ? error.message : 'Category added.')
    await load()
  }

  const editCategory = async (category: Category) => {
    if (!supabase) return
    const name = window.prompt('Edit category name', category.name)
    if (!name?.trim() || name.trim() === category.name) return
    const { error } = await supabase.from('categories').update({
      name: name.trim(),
      slug: slugify(name),
    }).eq('id', category.id)
    setMessage(error ? error.message : 'Category updated.')
    await load()
  }

  const deleteCategory = async (category: Category) => {
    if (!supabase || !window.confirm(`Delete ${category.name}?`)) return
    const { error } = await supabase.from('categories').delete().eq('id', category.id)
    setMessage(error ? 'Reassign products before deleting this category.' : 'Category deleted.')
    await load()
  }

  const removeImage = async (imageId: string, storagePath: string) => {
    if (!supabase || !window.confirm('Remove this photograph?')) return
    if (storagePath) await supabase.storage.from('product-images').remove([storagePath])
    const { error } = await supabase.from('product_images').delete().eq('id', imageId)
    setMessage(error ? error.message : 'Photograph removed.')
    await load()
  }

  if (!isSupabaseConfigured) return <section className="section container"><PageMeta title="Administrator" description="Administrator login"/><div className="notice">Supabase is not configured. Add the environment variables from .env.example to enable the administrator dashboard.</div></section>
  if (session === undefined) return <div className="container page-loading">Loading administrator...</div>
  if (!session) return (
    <section className="section"><div className="container auth-card"><PageMeta title="Administrator Login" description="Secure administrator login"/><h1>Administrator login</h1><p>Use the Supabase administrator account provided by the site owner.</p><form onSubmit={login}><label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required/></label><button className="button" type="submit">Sign in</button>{message && <p className="error">{message}</p>}</form></div></section>
  )

  const available = products.filter(p => p.availability_status === 'available').length
  const editingProduct = products.find(p => p.id === editing)
  return (
    <section className="admin-section"><div className="container">
      <PageMeta title="Administrator Dashboard" description="Mulani Jewellers catalogue administration"/>
      <div className="admin-head"><div><p className="eyebrow">Catalogue manager</p><h1>Dashboard</h1></div><button className="button outline" onClick={() => supabase?.auth.signOut()}><LogOut size={17}/> Sign out</button></div>
      <div className="stats"><div><strong>{products.length}</strong><span>Total products</span></div><div><strong>{available}</strong><span>Available</span></div><div><strong>{products.length - available}</strong><span>Out of stock</span></div><div><strong>{categories.length}</strong><span>Categories</span></div></div>
      {message && <p className="admin-message">{message}</p>}
      <div className="admin-layout">
        <form className="admin-form" onSubmit={saveProduct}>
          <h2>{editing ? 'Edit product' : 'Add a product'}</h2>
          <label>Product name<input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required/></label>
          <label>Price (₹)<input type="number" min="1" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required/></label>
          <label>Category<select value={form.category_id} onChange={e => setForm({...form, category_id: e.target.value})} required><option value="">Select category</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          <label>Description<textarea rows={4} value={form.description} onChange={e => setForm({...form, description: e.target.value})}/></label>
          <label>Availability<select value={form.availability_status} onChange={e => setForm({...form, availability_status: e.target.value})}><option value="available">Available</option><option value="out_of_stock">Out of stock</option></select></label>
          <div className="checks"><label><input type="checkbox" checked={form.is_featured} onChange={e => setForm({...form, is_featured: e.target.checked})}/> Featured</label><label><input type="checkbox" checked={form.is_new_arrival} onChange={e => setForm({...form, is_new_arrival: e.target.checked})}/> New arrival</label></div>
          <label>Product photographs<input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e => setFiles(Array.from(e.target.files || []))}/><small>JPEG, PNG or WebP, up to 8 MB each.</small></label>
          {editingProduct?.images?.length ? <div className="existing-images">{editingProduct.images.map(image => <span key={image.id}><img src={image.image_url} alt="Product photograph"/><button type="button" onClick={() => removeImage(image.id, image.storage_path)}>Remove</button></span>)}</div> : null}
          <button className="button" disabled={uploading}><PackagePlus size={18}/>{uploading ? 'Saving...' : editing ? 'Save changes' : 'Add product'}</button>
          {editing && <button type="button" className="button outline" onClick={() => { setEditing(null); setForm(emptyProduct) }}>Cancel edit</button>}
        </form>
        <div className="admin-products">
          <div className="admin-subhead"><h2>Products</h2><button className="button outline" onClick={addCategory}>+ Category</button></div>
          <div className="category-list">{categories.map(c => <span key={c.id}>{c.name}<button onClick={() => editCategory(c)}>Edit</button><button onClick={() => deleteCategory(c)} aria-label={`Delete ${c.name}`}><Trash2 size={14}/></button></span>)}</div>
          {products.map(p => <div className="admin-row" key={p.id}><div><strong>{p.name}</strong><small>{p.category?.name} · ₹{p.price} · {p.availability_status === 'available' ? 'Available' : 'Out of stock'}</small></div><div><a href={`/products/${p.slug}`} target="_blank" rel="noreferrer">Preview</a><button onClick={() => edit(p)}>Edit</button><button onClick={() => remove(p)}><Trash2 size={15}/></button></div></div>)}
        </div>
      </div>
    </div></section>
  )
}
