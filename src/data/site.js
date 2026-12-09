// Informations de l'entreprise : seule source de vérité pour tout le site.
export const business = {
  name: "VIDE MAISON SOUGMAHOUSE",
  phone: "+32 485 74 61 25",
  phoneHref: "tel:+32485746125",
  whatsapp: "https://wa.me/32485746125",
  email: "sougmahouse@gmail.com",
  emailHref: "mailto:sougmahouse@gmail.com",
  location: "Bruxelles et ses environs, Belgique",
  video: "https://www.youtube.com/embed/z2AvrU8UVuE",
  // ⚠ À RENSEIGNER : identifiant Formspree réel (la fin de https://formspree.io/f/XXXXXXXX).
  // Recommandé : variable d'environnement VITE_FORMSPREE_ID (voir README). Ne jamais inventer d'identifiant.
  formspreeId: import.meta.env.VITE_FORMSPREE_ID || "",
  // Ajouter uniquement des liens confirmés : { label: 'Facebook', href: 'https://…' }
  socials: [],
};

export const navLinks = [
  { id: "accueil", label: "Accueil" },
  { id: "apropos", label: "À propos" },
  { id: "services", label: "Services" },
  { id: "galerie", label: "Galerie" },
  { id: "contact", label: "Contact" },
];

export const requestTypes = [
  "Vide maison",
  "Nettoyage de maison",
  "Vide maison et nettoyage",
  "Autre demande",
];
