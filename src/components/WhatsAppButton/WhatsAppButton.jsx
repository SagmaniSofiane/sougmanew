import { FaWhatsapp } from 'react-icons/fa'
import Button from '../Button/Button.jsx'
import { business } from '../../data/site.js'

export default function WhatsAppButton({ children = 'Écrire sur WhatsApp', ...props }) {
  return <Button href={business.whatsapp} target="_blank" rel="noopener noreferrer" icon={FaWhatsapp} {...props}>{children}</Button>
}
