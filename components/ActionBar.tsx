import Link from "next/link";
import { site, waLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

// Mobile: a fixed bottom bar (call / WhatsApp / quote).
// Desktop: a single floating WhatsApp button.
export function ActionBar() {
  const msg = "Hi Sam, I found you on samservicesbelize.com and need help with: ";
  return (
    <>
      <div className="actionbar" role="navigation" aria-label="Quick contact">
        <a href={`tel:${site.phones[0].tel}`} className="actionbar__item">
          <PhoneIcon size={18} />
          <span>Call</span>
        </a>
        <a href={waLink(msg)} target="_blank" rel="noopener" className="actionbar__item actionbar__item--wa">
          <WhatsAppIcon size={20} />
          <span>WhatsApp</span>
        </a>
        <Link href="/quote" className="actionbar__item actionbar__item--quote">
          <span>Get a quote</span>
        </Link>
      </div>
      <a href={waLink(msg)} target="_blank" rel="noopener" className="wa-float" aria-label="Message Sam on WhatsApp">
        <WhatsAppIcon size={28} />
        <span className="wa-float__label">Message on WhatsApp</span>
      </a>
    </>
  );
}
