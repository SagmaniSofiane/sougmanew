import { FaBoxOpen, FaSprayCan } from 'react-icons/fa'

// Services confirmés uniquement. Ne pas ajouter d'autres prestations sans confirmation du client.
export const services = [
  { id: 'vide-maison', icon: FaBoxOpen, scene: 'empty', title: 'Vide maison', text: 'Nous vous accompagnons pour vider votre maison et libérer vos espaces, avec un interlocuteur unique du premier contact à la fin de l’intervention.' },
  { id: 'nettoyage', icon: FaSprayCan, scene: 'kitchen', title: 'Nettoyage de maison', text: 'Un nettoyage soigné de votre maison pour retrouver des pièces propres, fraîches et agréables à vivre.' },
]
