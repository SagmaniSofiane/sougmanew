import './Button.css'

export default function Button({ href, variant = 'primary', size = 'md', icon: Icon, children, className = '', ...rest }) {
  const cls = `btn btn--${variant} btn--${size} ${className}`
  const content = (<>{Icon && <Icon className="btn__icon" aria-hidden="true" />}<span>{children}</span></>)
  return href ? <a className={cls} href={href} {...rest}>{content}</a> : <button className={cls} {...rest}>{content}</button>
}
