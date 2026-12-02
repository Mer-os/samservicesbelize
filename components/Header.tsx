import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";
import { PhoneIcon } from "./icons";

export function Header() {
  const phone = site.phones[0];
  return (
    <header className="header">
      <div className="header__inner wrap">
        <Logo />
        <nav className="header__nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="header__actions">
          <a className="header__call" href={`tel:${phone.tel}`}>
            <PhoneIcon size={16} />
            <span>{phone.display}</span>
          </a>
          <Link className="btn btn--tan btn--sm header__quote" href="/quote">
            Get a quote
          </Link>
          <details className="menu">
            <summary aria-label="Open menu">
              <span className="menu__bars" aria-hidden />
              <span className="menu__label">Menu</span>
            </summary>
            <div className="menu__panel">
              <nav aria-label="Mobile">
                <Link href="/">Home</Link>
                {nav.map((n) => (
                  <Link key={n.href} href={n.href}>
                    {n.label}
                  </Link>
                ))}
                <Link href="/quote">Request a quote</Link>
              </nav>
              <div className="menu__phones">
                {site.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`}>
                    <PhoneIcon size={16} /> {p.display}
                  </a>
                ))}
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
