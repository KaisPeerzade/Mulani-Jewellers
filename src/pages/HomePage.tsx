import { ArrowRight, Gem, MapPin, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { ProductCard } from '../components/ProductCard'
import { useCatalogue } from '../hooks/useCatalogue'
import { whatsappUrl } from '../lib/utils'

export function HomePage() {
  const { products, categories, loading } = useCatalogue()
  const whatsapp = whatsappUrl(import.meta.env.VITE_WHATSAPP_NUMBER)
  const featured = products.filter(p => p.is_featured).slice(0, 4)
  return (
    <>
      <PageMeta title="Premium 1-Gram Gold-Coated Jewellery" description="Explore premium 1-gram gold-coated jewellery from Mulani Jewellers in Kondhwa Khurd, Pune."/>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Kondhwa Khurd · Pune</p>
            <h1>Jewellery that<br/><em>feels special.</em></h1>
            <p>Discover elegant 1-gram gold-coated designs, thoughtfully selected for everyday celebrations and memorable occasions.</p>
            <div className="actions"><Link className="button" to="/catalogue">Explore collection <ArrowRight size={18}/></Link>{whatsapp && <a className="button outline" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Ask on WhatsApp</a>}</div>
          </div>
          <div className="hero-art"><div className="hero-ring">MJ</div><p>1-Gram Gold-Coated Jewellery</p></div>
        </div>
      </section>
      <section className="section"><div className="container">
        <div className="section-heading"><div><p className="eyebrow">Browse by style</p><h2>Jewellery categories</h2></div><Link to="/catalogue">View full catalogue <ArrowRight size={17}/></Link></div>
        <div className="category-grid">{categories.map((category, i) => <Link key={category.id} to={`/catalogue?category=${category.slug}`}><span>0{i + 1}</span><h3>{category.name}</h3><p>Explore collection</p></Link>)}</div>
      </div></section>
      <section className="section warm"><div className="container">
        <div className="section-heading"><div><p className="eyebrow">Selected for you</p><h2>Featured designs</h2></div></div>
        {loading ? <div className="product-grid"><div className="skeleton"/><div className="skeleton"/></div> : <div className="product-grid">{featured.map(p => <ProductCard key={p.id} product={p}/>)}</div>}
      </div></section>
      <section className="section"><div className="container values-grid">
        <div><p className="eyebrow">The Mulani experience</p><h2>Made for beautiful moments.</h2><p>Our catalogue brings the in-store jewellery experience closer to you, with clear details and direct assistance when you need it.</p></div>
        <div className="value"><Gem/><h3>Thoughtful designs</h3><p>Elegant 1-gram gold-coated jewellery for everyday and occasion wear.</p></div>
        <div className="value"><ShieldCheck/><h3>Clear information</h3><p>Browse prices and availability before contacting the shop.</p></div>
        <div className="value"><Sparkles/><h3>Personal assistance</h3><p>Enquire directly on WhatsApp for details about a specific design.</p></div>
      </div></section>
      <section className="section contact-banner"><div className="container"><MapPin/><div><p className="eyebrow">Visit our store</p><h2>Kondhwa Khurd, Pune</h2><p>Explore the collection online and contact us for more information.</p></div>{whatsapp ? <a className="button" href={whatsapp} target="_blank" rel="noreferrer">Chat with us <MessageCircle size={18}/></a> : <span className="muted">WhatsApp number not configured</span>}</div></section>
    </>
  )
}
