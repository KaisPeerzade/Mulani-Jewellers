import { Camera, MapPin } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { useSettings } from '../context/settings'

export function AboutPage() {
  const { settings } = useSettings()
  return <>
    <PageMeta title="About Us" description="Learn about Mulani Jewellers, a 1-gram gold-coated jewellery shop in Kondhwa Khurd, Pune."/>
    <section className="page-hero"><div className="container"><p className="eyebrow">Our story</p><h1>About Mulani Jewellers</h1></div></section>
    <section className="section"><div className="container about-grid">
      <div><p className="eyebrow">Kondhwa Khurd · Pune</p><h2>Jewellery for every beautiful moment.</h2></div>
      <div><p>{settings.business_description}</p><p>Mulani Jewellers is a retail jewellery shop specialising in 1-gram gold-coated jewellery. Our catalogue brings together designs customers can discover at their own pace before contacting the shop.</p><p>We believe in clear information, personal attention and a simple way to ask about the jewellery you like.</p></div>
    </div></section>
  </>
}

export function ContactPage() {
  const { settings } = useSettings()
  return <>
    <PageMeta title="Contact" description="Contact Mulani Jewellers in Kondhwa Khurd, Pune through WhatsApp or Instagram."/>
    <section className="page-hero"><div className="container"><p className="eyebrow">Get in touch</p><h1>Contact Mulani Jewellers</h1></div></section>
    <section className="section"><div className="container contact-grid">
      <div className="contact-card"><MapPin/><h3>Visit our shop</h3><p>{settings.business_address}</p></div>
      <div className="contact-card"><h3>WhatsApp</h3><WhatsAppButton/></div>
      <div className="contact-card"><Camera/><h3>Instagram</h3>{settings.instagram_url ? <a href={settings.instagram_url} target="_blank" rel="noreferrer">Visit our Instagram</a> : <p>Instagram link has not been configured yet.</p>}</div>
    </div></section>
  </>
}
