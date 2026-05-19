import { brand, navigation } from '../../data/siteConfig'

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top">
        {brand}
      </a>
      <nav>
        {navigation.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
