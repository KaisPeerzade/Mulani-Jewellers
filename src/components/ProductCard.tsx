import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { WhatsAppButton } from './WhatsAppButton'

export function ProductCard({ product }: { product: Product }) {
  const image = [...(product.images || [])].sort((a, b) => a.display_order - b.display_order)[0]?.image_url
  return (
    <article className="product-card">
      <Link to={`/products/${product.slug}`} className="product-image">
        {image ? <img src={image} alt={product.name} loading="lazy"/> : <div className="placeholder">Mulani Jewellers</div>}
        <span className={`status ${product.availability_status}`}>{product.availability_status === 'available' ? 'Available' : 'Out of stock'}</span>
      </Link>
      <div className="product-info">
        <p className="eyebrow">{product.category?.name || 'Jewellery'}</p>
        <h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3>
        {product.description && <p className="product-description">{product.description}</p>}
        <div className="product-bottom"><WhatsAppButton productName={product.name} productSlug={product.slug} className="card-whatsapp" compact/><Link to={`/products/${product.slug}`} aria-label={`View ${product.name}`}><ArrowUpRight/></Link></div>
      </div>
    </article>
  )
}
