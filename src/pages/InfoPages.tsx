import { Camera, MapPin, MessageCircle } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { whatsappUrl } from '../lib/utils'

export function AboutPage() {
  return <>
    <PageMeta title="About Us" description="Learn about Mulani Jewellers, a 1-gram gold-coated jewellery shop in Kondhwa Khurd, Pune."/>
    <section className="page-hero"><div className="container"><p className="eyebrow">Our story</p><h1>About Mulani Jewellers</h1></div></section>
    <section className="section"><div className="container about-grid">
      <div><p className="eyebrow">Kondhwa Khurd · Pune</p><h2>Jewellery for every beautiful moment.</h2></div>
      <div><p>Mulani Jewellers is a retail jewellery shop specialising in 1-gram gold-coated jewellery. Our catalogue brings together designs customers can discover at their own pace before contacting the shop.</p><p>We believe in clear information, personal attention and a simple way to ask about the jewellery you like.</p></div>
    </div></section>
  </>
}

export function ContactPage() {
  const whatsapp = whatsappUrl(import.meta.env.VITE_WHATSAPP_NUMBER)
  const instagram = import.meta.env.VITE_INSTAGRAM_URL
  return <>
    <PageMeta title="Contact" description="Contact Mulani Jewellers in Kondhwa Khurd, Pune through WhatsApp or Instagram."/>
    <section className="page-hero"><div className="container"><p className="eyebrow">Get in touch</p><h1>Contact Mulani Jewellers</h1></div></section>
    <section className="section"><div className="container contact-grid">
      <div className="contact-card"><MapPin/><h3>Visit our shop</h3><p>Kondhwa Khurd, Pune, Maharashtra, India.</p></div>
      <div className="contact-card"><MessageCircle/><h3>WhatsApp</h3>{whatsapp ? <a href={whatsapp} target="_blank" rel="noreferrer">Start a conversation</a> : <p>WhatsApp number has not been configured yet.</p>}</div>
      <div className="contact-card"><Camera/><h3>Instagram</h3>{instagram ? <a href={instagram} target="_blank" rel="noreferrer">Visit our Instagram</a> : <p>Instagram link has not been configured yet.</p>}</div>
    </div></section>
  </>
}
