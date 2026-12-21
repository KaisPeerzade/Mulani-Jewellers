import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { ProductCard } from '../components/ProductCard'
import { useCatalogue } from '../hooks/useCatalogue'

export function CataloguePage() {
  const { products, categories, loading, error } = useCatalogue()
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(params.get('category') || 'all')
  const [availability, setAvailability] = useState('all')
  const [sort, setSort] = useState('newest')
  const filtered = useMemo(() => {
    let result = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    if (category !== 'all') result = result.filter(p => p.category?.slug === category)
    if (availability !== 'all') result = result.filter(p => availability === 'new' ? p.is_new_arrival : p.availability_status === availability)
    return [...result].sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  }, [products, query, category, availability, sort])
  return (
    <>
      <PageMeta title="Jewellery Catalogue" description="Browse 1-gram gold-coated jewellery, prices and availability at Mulani Jewellers."/>
      <section className="page-hero"><div className="container"><p className="eyebrow">The collection</p><h1>Jewellery catalogue</h1><p>Browse our designs and enquire about a piece directly on WhatsApp.</p></div></section>
      <section className="section"><div className="container">
        <div className="filters">
          <label className="search"><Search/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search jewellery..."/></label>
          <select value={category} onChange={e => setCategory(e.target.value)}><option value="all">All categories</option>{categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}</select>
          <select value={availability} onChange={e => setAvailability(e.target.value)}><option value="all">All availability</option><option value="available">Available</option><option value="out_of_stock">Out of stock</option><option value="new">New arrivals</option></select>
          <select value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest first</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
        </div>
        {error && <p className="error">{error}</p>}
        {loading ? <div className="product-grid"><div className="skeleton"/><div className="skeleton"/><div className="skeleton"/></div> : filtered.length ? <div className="product-grid">{filtered.map(p => <ProductCard key={p.id} product={p}/>)}</div> : <div className="empty">No jewellery matches these filters.</div>}
      </div></section>
    </>
  )
}
