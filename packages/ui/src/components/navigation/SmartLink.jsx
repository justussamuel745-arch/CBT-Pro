import { Link } from 'react-router'

const EXTERNAL = /^(https?:)?\/\/|^mailto:|^tel:/i

/* One link component for both sites. Absolute addresses (other subdomain,
   email, phone) become a normal <a href>; internal paths use the router. */
export function SmartLink({ to, children, ...rest }) {
  if (EXTERNAL.test(to)) {
    return (
      <a href={to} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} {...rest}>
      {children}
    </Link>
  )
}
