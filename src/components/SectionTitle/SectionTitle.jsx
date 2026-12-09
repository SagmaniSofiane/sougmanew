import './SectionTitle.css'

export default function SectionTitle({ id, title, children, align = 'left', tone = 'dark' }) {
  return (
    <div className={`stitle stitle--${align} stitle--${tone}`}>
      <h2 id={id} data-reveal>{title}</h2>
      {children && <p data-reveal style={{ '--i': 1 }}>{children}</p>}
    </div>
  )
}
