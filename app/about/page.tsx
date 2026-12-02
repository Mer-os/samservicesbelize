import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { Img } from "@/components/Img";
import { Pending } from "@/components/Pending";
import { photos, press, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Sam's Services is run by Samuel Ack in Placencia Village, with his son Gary, covering electrical, AC, plumbing and handyman work across Southern Belize.",
};

export default function AboutPage() {
  const spotlight = press[0];
  return (
    <>
      <PageHead
        eyebrow="About"
        title="Built on hard work"
        lede="Sam's Services is run by Samuel Ack, a Placencia Village technician and business owner, with his son Gary at his side."
      />
      <section className="section">
        <div className="wrap split">
          <figure className="job" style={{ margin: 0 }}>
            <Img photo={photos.generator} sizes="(min-width: 1040px) 45vw, 100vw" />
            <figcaption>
              <span className="job__trade">On the job</span>
              <span className="job__cap">Sam (right) after a standby generator install</span>
            </figcaption>
          </figure>
          <div className="prose">
            <p>
              Samuel Ack, Sam to his clients, is a Maya entrepreneur who grew up knowing what hard work means. He decided early that being his own boss would set the pace for his growth, and built Sam&rsquo;s Services on the Placencia peninsula.
            </p>
            <p>
              Today the business covers four trades: electrical, air conditioning and refrigeration, plumbing, and handyman and renovation work. That matters on real jobs, where a new AC needs its own circuit, or a bathroom refit needs a plumber and an electrician in the same week.
            </p>
            <p>
              Sam is still on the tools. Homeowners, holiday-rental owners, hotels and businesses call for everything from a dripping tap to a full standby generator install. Clients abroad can handle the whole job over WhatsApp, with photos sent when it&rsquo;s done.
            </p>
            <h2 className="h-sub" style={{ marginTop: 12 }}>
              The next generation
            </h2>
            <p>
              Sam&rsquo;s son Gary has followed him into the trade. He has a natural talent for fixing things, and Sam counts him among the business&rsquo;s greatest assets. Sam is encouraging him to build his experience and, one day, a business of his own.
            </p>
            <blockquote className="pullquote">
              &ldquo;{spotlight.quote}&rdquo;
              <cite>
                {spotlight.quoteBy}, in {spotlight.outlet}, {spotlight.date}
              </cite>
            </blockquote>
            <div className="facts facts--light">
              <div className="fact">
                <span className="fact__k">In business</span>
                <span className="fact__v">{site.yearsInBusiness ? `${site.yearsInBusiness} yrs` : <Pending>Years</Pending>}</span>
              </div>
              <div className="fact">
                <span className="fact__k">Licences</span>
                <span className="fact__v">
                  <Pending>Licences</Pending>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div>
            <p className="eyebrow eyebrow--light">Recognition</p>
            <h2 className="section__title" style={{ marginTop: 14 }}>
              Award of Appreciation
            </h2>
            <p className="meet__body">
              Sam&rsquo;s Services, Repairs and Installs received an Award of Appreciation in recognition of its work. The business has also been featured by Maya Culture-Belize (2022) and Hot Off The Press - Belize (2025).
            </p>
            <Pending block>Who presented the award, the year, and what it was for</Pending>
            <div className="facts" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="fact">
                <span className="fact__k">Based in</span>
                <span className="fact__v">{site.base}</span>
              </div>
              <div className="fact">
                <span className="fact__k">Working hours</span>
                <span className="fact__v">{site.hours ?? <Pending>Hours</Pending>}</span>
              </div>
            </div>
          </div>
          <div className="meet__photo" style={{ maxWidth: 460, justifySelf: "center", width: "100%" }}>
            <Img photo={photos.award} sizes="(min-width: 1040px) 30vw, 100vw" />
          </div>
        </div>
      </section>
      <CallBand />
    </>
  );
}
