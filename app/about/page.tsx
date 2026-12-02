import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { Img } from "@/components/Img";
import { Pending } from "@/components/Pending";
import { photos, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Sam's Services is a Placencia Village repairs and installs business covering electrical, AC, plumbing and handyman work across Southern Belize.",
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        eyebrow="About"
        title="Local, hands-on, and on the job"
        lede="Sam's Services, Repairs & Installs is based in Placencia Village and works across Southern Belize."
      />
      <section className="section">
        <div className="wrap split">
          <figure className="job" style={{ margin: 0 }}>
            <Img photo={photos.generator} sizes="(min-width: 1040px) 45vw, 100vw" />
            <figcaption>
              <span className="job__trade">The crew</span>
              <span className="job__cap">Sam (right) and the team after a generator install</span>
            </figcaption>
          </figure>
          <div className="prose">
            <Pending block>Sam&rsquo;s story: how and when the business started, and Sam&rsquo;s background in the trades</Pending>
            <p>
              The business covers four trades: electrical, air conditioning and refrigeration, plumbing, and handyman and renovation work. That matters on real jobs, where a new AC needs a dedicated circuit, or a bathroom refit needs a plumber and an electrician in the same week.
            </p>
            <p>
              Sam works alongside the crew, on the tools. Homeowners, holiday-rental managers, hotels and businesses across the south call for everything from a dripping tap to a full standby generator install.
            </p>
            <Pending block>Team size, and any licences, certifications or training</Pending>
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
              Sam&rsquo;s Services, Repairs and Installs received an Award of Appreciation in recognition of its work.
            </p>
            <div style={{ marginTop: 18 }}>
              <Pending block>Who presented it, the year, and what it was for</Pending>
            </div>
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
