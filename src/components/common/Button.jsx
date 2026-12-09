import { Link } from 'react-router-dom'

const variants = { primary: 'btn btn-primary', dark: 'btn btn-dark', outline: 'btn btn-outline', 'outline-dark': 'btn btn-outline-dark' }

/** Renders <Link> for internal routes (to), <a> for external/mailto/tel (href), <button> otherwise. */
export default function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const cls = `${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button className={cls} {...rest}>{children}</button>
}
