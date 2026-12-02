import Link from "next/link";
import { site, waLink } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "./icons";

export function CallBand({ title = "Something not working?" }: { title?: string }) {
  return (
    <section className="callband">
      <div className="wrap callband__inner">
        <div>
          <p className="eyebrow eyebrow--light">Talk to Sam directly</p>
          <h2 className="callband__title">{title}</h2>
        </div>
        <div className="callband__phones">
          {site.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="callband__phone">
              {p.display}
            </a>
          ))}
        </div>
        <div className="callband__ctas">
          <a href={waLink("Hi Sam, I need help with: ")} target="_blank" rel="noopener" className="btn btn--light">
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
          <Link href="/quote" className="btn btn--tan">
            Request a quote <ArrowIcon size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
