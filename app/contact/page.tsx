import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { Pending } from "@/components/Pending";
import { ArrowIcon } from "@/components/icons";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call 622-1813 or 631-3560, or message Sam's Services on WhatsApp. Based in Placencia Village, Belize.",
};

export default function ContactPage() {
  return (
    <>
      <PageHead eyebrow="Contact" title="Call or message Sam" lede="The fastest way to reach Sam is a phone call or WhatsApp. Send a photo of the problem and you'll get a quicker answer." />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ display: "grid", gap: 14 }}>
          <div className="contact-grid">
            {site.phones.map((p, i) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="contact-card">
                <span className="contact-card__k">Phone {i + 1}</span>
                <span className="contact-card__v">{p.display}</span>
                <p>Tap to call</p>
              </a>
            ))}
            <a href={waLink("Hi Sam, ")} target="_blank" rel="noopener" className="contact-card">
              <span className="contact-card__k">WhatsApp</span>
              <span className="contact-card__v">{site.whatsapp.display}</span>
              <p>Photos and voice notes welcome</p>
            </a>
            <div className="contact-card">
              <span className="contact-card__k">Email</span>
              {site.email ? <span className="contact-card__v">{site.email}</span> : <span className="contact-card__v"><Pending>Business email</Pending></span>}
            </div>
            <div className="contact-card">
              <span className="contact-card__k">Hours</span>
              {site.hours ? <span className="contact-card__v">{site.hours}</span> : <span className="contact-card__v"><Pending>Working hours, and whether emergency call-outs are offered</Pending></span>}
            </div>
            <div className="contact-card">
              <span className="contact-card__k">Based in</span>
              <span className="contact-card__v">Placencia Village</span>
              <p>Serving Southern Belize</p>
            </div>
          </div>
          <Pending block>Which number takes WhatsApp (currently set to 622-1813)</Pending>
          <div className="map" style={{ marginTop: 20 }}>
            <iframe
              title="Map of Placencia Village, Belize"
              src="https://www.google.com/maps?q=Placencia+Village,+Belize&z=13&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p style={{ marginTop: 20 }}>
            <Link href="/quote" className="textlink">
              Or send a quote request <ArrowIcon size={16} />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
