import { MessageCircle } from 'lucide-react'
import { useSettings } from '../context/settings'
import { productUrl, whatsappUrl } from '../lib/utils'

interface WhatsAppButtonProps {
  productName?: string
  productSlug?: string
  className?: string
  compact?: boolean
}

export function WhatsAppButton({
  productName,
  productSlug,
  className = 'button whatsapp',
  compact = false,
}: WhatsAppButtonProps) {
  const { settings } = useSettings()
  const message = productName && productSlug
    ? `Hello Mulani Jewellers!\n\nI am interested in this jewellery design.\n\nProduct Name: ${productName}\n\nProduct Link: ${productUrl(productSlug)}\n\nCould you please share the price and availability of this product?\n\nThank you!`
    : undefined
  const url = whatsappUrl(settings.whatsapp_number, message)

  if (!url) {
    return <span className="notice">WhatsApp number is not configured.</span>
  }

  return (
    <a
      className={className}
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={productName ? `Enquire for price for ${productName} on WhatsApp` : 'Contact Mulani Jewellers on WhatsApp'}
    >
      <MessageCircle size={compact ? 15 : 18}/>
      {productName ? 'Enquire for Price on WhatsApp' : 'Contact on WhatsApp'}
    </a>
  )
}
