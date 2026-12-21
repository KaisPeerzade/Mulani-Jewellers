import { MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { ProductCard } from '../components/ProductCard'
import { useCatalogue } from '../hooks/useCatalogue'
import { formatPrice, productUrl, whatsappUrl } from '../lib/utils'

export function ProductPage() {
  const { slug } = useParams()
  const { products, loading } = useCatalogue()
  const [selected, setSelected] = useState(0)
  const product = products.find(p => p.slug === slug)
  if (loading) return <div className="container page-loading">Loading product...</div>
  if (!product) return <div className="container empty">Product not found. <Link to="/catalogue">Browse catalogue</Link></div>
  const images = product.images?.sort((a, b) => a.display_order - b.display_order) || []
  const message = `Hello Mulani Jewellers,\n\nI am interested in this jewellery design.\n\nProduct: ${product.name}\nPrice: ${formatPrice(product.price)}\nProduct Link: ${productUrl(product.slug)}\n\nPlease share more details about this product.\n\nThank you.`
  const whatsapp = whatsappUrl(import.meta.env.VITE_WHATSAPP_NUMBER, message)
  const related = products.filter(p => p.id !== product.id && p.category_id === product.category_id).slice(0, 3)
  return (
    <>
      <PageMeta title={product.name} description={product.description}/>
      <section className="section"><div className="container product-detail">
        <div>
          <div className="detail-image">{images[selected]?.image_url ? <img src={images[selected].image_url} alt={product.name}/> : <div className="placeholder">Mulani Jewellers</div>}</div>
          {images.length > 1 && <div className="thumbs">{images.map((image, i) => <button key={image.id} onClick={() => setSelected(i)} className={selected === i ? 'active' : ''}><img src={image.image_url} alt={`${product.name} ${i + 1}`}/></button>)}</div>}
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category?.name || 'Jewellery'}</p><h1>{product.name}</h1>
          <strong className="detail-price">{formatPrice(product.price)}</strong>
          <span className={`status standalone ${product.availability_status}`}>{product.availability_status === 'available' ? 'Available' : 'Out of stock'}</span>
          <p>{product.description}</p>
          {whatsapp ? <a className="button whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle/> Enquire on WhatsApp</a> : <div className="notice">WhatsApp is not configured yet. Please contact the shop directly.</div>}
          <p className="fine-print">This is a catalogue enquiry. No online purchase or payment is available.</p>
        </div>
      </div></section>
      {related.length > 0 && <section className="section warm"><div className="container"><h2>Related designs</h2><div className="product-grid">{related.map(p => <ProductCard key={p.id} product={p}/>)}</div></div></section>}
    </>
  )
}
