import Link from "next/link";
import { nav, services, site, waLink } from "@/lib/site";
import { Logo } from "./Logo";
import { Pending } from "./Pending";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Logo tone="light" />
          <p>
            Electrical, AC, plumbing and handyman work from {site.base}, for homes, rentals and businesses across {site.region}.
          </p>
        </div>
        <div>
          <h3 className="footer__h">Services</h3>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="footer__h">Company</h3>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/quote">Request a quote</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="footer__h">Reach Sam</h3>
          <ul>
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`}>{p.display}</a>
              </li>
            ))}
            <li>
              <a href={waLink()} target="_blank" rel="noopener">
                WhatsApp
              </a>
            </li>
            <li>Email: {site.email ?? <Pending>Email address</Pending>}</li>
            <li>Hours: {site.hours ?? <Pending>Working hours</Pending>}</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__base">
        <span>
          &copy; {new Date().getFullYear()} {site.fullName}. {site.base}, {site.country}.
        </span>
        <span>{site.domain}</span>
      </div>
    </footer>
  );
}
