import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { Img } from "@/components/Img";
import { ArrowIcon } from "@/components/icons";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Electrical, air conditioning and refrigeration, plumbing, and handyman and renovation work in Placencia and Southern Belize.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHead
        eyebrow="Services"
        title="Repairs & installs, start to finish"
        lede="Residential and commercial. Small fixes and full installs. If it runs on power or water, or just needs fixing, start here."
      />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="svc-list">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="svc-row">
                <span className="svc-row__name">{s.name}</span>
                <span className="svc-row__short">{s.lede}</span>
                <span className="svc-row__arrow">
                  <ArrowIcon />
                </span>
                <span className="svc-row__thumb" aria-hidden>
                  <Img photo={s.photo} sizes="180px" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CallBand title="Not sure which trade you need?" />
    </>
  );
}
