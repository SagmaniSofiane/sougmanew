import './Logo.css'

// tone="dark" : logo pour fonds clairs · tone="light" : logo pour fonds sombres
export default function Logo({ tone = 'dark' }) {
  return (
    <span className={`logo logo--${tone}`} role="img" aria-label="VIDE MAISON SOUGMAHOUSE">
      <svg className="logo__mark" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M7 25 24 10l17 15M12 21.5V37a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path className="logo__spark" d="M24 20.5c.9 4.1 2.4 5.6 6.5 6.5-4.1.9-5.6 2.4-6.5 6.5-.9-4.1-2.4-5.6-6.5-6.5 4.1-.9 5.6-2.4 6.5-6.5z" />
        <path className="logo__spark" d="M38 7c.4 1.9 1.1 2.6 3 3-1.9.4-2.6 1.1-3 3-.4-1.9-1.1-2.6-3-3 1.9-.4 2.6-1.1 3-3z" />
      </svg>
      <span className="logo__text" aria-hidden="true">
        <span className="logo__desc">VIDE MAISON</span>
        <span className="logo__name">SOUGMAHOUSE</span>
      </span>
    </span>
  )
}
