import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { Img } from "@/components/Img";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { services, site, waLink } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: `${s.name} in Placencia`, description: `${s.lede} Serving Placencia Village and Southern Belize.` };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  const msg = `Hi Sam, I need help with ${s.name.toLowerCase()}: `;

  return (
    <>
      <PageHead eyebrow="Services" title={s.name} lede={s.lede}>
        <div className="hero__ctas">
          <a href={`tel:${site.phones[0].tel}`} className="btn btn--navy">
            <PhoneIcon /> Call {site.phones[0].display}
          </a>
          <a href={waLink(msg)} target="_blank" rel="noopener" className="btn btn--wa">
            <WhatsAppIcon /> WhatsApp
          </a>
        </div>
      </PageHead>

      <section className="section">
        <div className="wrap svc-detail">
          <figure className="svc-detail__photo job" style={{ margin: 0 }}>
            <Img photo={s.photo} sizes="(min-width: 1040px) 45vw, 100vw" />
            <figcaption>
              <span className="job__trade">{s.photo.trade}</span>
              <span className="job__cap">{s.photo.caption}</span>
            </figcaption>
          </figure>
          <div style={{ display: "grid", gap: 44 }}>
            <div>
              <h2 className="h-sub">What we handle</h2>
              <ul className="checklist">
                {s.jobs.map((j) => (
                  <li key={j}>{j}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="h-sub">Time to call if&hellip;</h2>
              <ul className="signs">
                {s.signs.map((j) => (
                  <li key={j}>{j}</li>
                ))}
              </ul>
            </div>
            <div>
              <Link href={`/quote?service=${s.slug}`} className="btn btn--tan">
                Request a quote <ArrowIcon size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--sand" style={{ paddingBlock: 56 }}>
        <div className="wrap">
          <p className="eyebrow" style={{ marginBottom: 18 }}>
            Other services
          </p>
          <div className="other-svcs">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="other-svc">
                <span>
                  {o.name}
                </span>
                <ArrowIcon />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CallBand />
    </>
  );
}
