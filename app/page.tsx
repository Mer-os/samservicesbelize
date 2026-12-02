import Link from "next/link";
import { CallBand } from "@/components/CallBand";
import { Img } from "@/components/Img";
import { Pending } from "@/components/Pending";
import { ArrowIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { photos, reviews, services, site, waLink } from "@/lib/site";
import { ReviewCard } from "@/components/Reviews";

const clients = [
  { t: "Homeowners", d: "Repairs, upgrades and the jobs that can't wait." },
  { t: "Rentals", d: "Turnovers and upkeep for property managers and owners abroad." },
  { t: "Hotels & restaurants", d: "Cooling, ice machines and power that guests rely on." },
  { t: "Shops & offices", d: "Lighting, circuits, AC and plumbing that keep the doors open." },
];

export default function Home() {
  const phone = site.phones[0];
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <p className="eyebrow rise">Placencia Village &middot; Southern Belize</p>
            <h1 className="hero__title rise rise-2">
              Power, cooling and water. <em>Fixed right.</em>
            </h1>
            <p className="hero__lede rise rise-3">
              Electrical, air conditioning, plumbing and handyman work for homes, rentals and businesses. One local crew for the whole job, from the wiring to the finish.
            </p>
            <div className="hero__ctas rise rise-4">
              <a href={`tel:${phone.tel}`} className="btn btn--navy">
                <PhoneIcon /> Call {phone.display}
              </a>
              <a href={waLink("Hi Sam, I need help with: ")} target="_blank" rel="noopener" className="btn btn--wa">
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
            <p className="hero__meta rise rise-4">
              Prefer it in writing?{" "}
              <Link href="/quote" className="textlink">
                Request a quote <ArrowIcon size={16} />
              </Link>
            </p>
          </div>

          <div className="hero__visual rise rise-3">
            <div className="hero__photo">
              <Img photo={photos.generator} sizes="(min-width: 1040px) 46vw, 100vw" priority />
            </div>
            <div className="ticket" aria-hidden>
              <p className="ticket__title">Standby generator and transfer switch, installed by Sam&rsquo;s crew.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className="section__title" style={{ marginTop: 14 }}>
                Four trades, one call
              </h2>
            </div>
            <p className="section__intro">
              Most jobs touch more than one trade. A new AC needs a circuit. A bathroom refit needs a plumber and an electrician. Sam&rsquo;s crew covers all of it, so you are not chasing three contractors.
            </p>
          </div>
          <div className="svc-list">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="svc-row">
                <span className="svc-row__name">{s.name}</span>
                <span className="svc-row__short">{s.short}</span>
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

      <section className="section section--sand">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">From the job log</p>
              <h2 className="section__title" style={{ marginTop: 14 }}>
                Real jobs, real photos
              </h2>
            </div>
            <p className="section__intro">
              No stock photography here. These are Sam and the crew on recent work around the south.
            </p>
          </div>
          <div className="joblog">
            {[photos.iceMachine, photos.minisplit, photos.renovation].map((p) => (
              <figure key={p.src} className="job">
                <Img photo={p} sizes="(min-width: 700px) 33vw, 100vw" />
                <figcaption>
                  <span className="job__trade">{p.trade}</span>
                  <span className="job__cap">{p.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            <Link href="/work" className="textlink">
              See more of our work <ArrowIcon size={16} />
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--navy">
        <div className="wrap meet">
          <div className="meet__photo">
            <Img photo={photos.awardCrop} sizes="(min-width: 1040px) 40vw, 100vw" />
          </div>
          <div>
            <p className="eyebrow eyebrow--light">Who you&rsquo;re calling</p>
            <p className="meet__quote" style={{ marginTop: 18 }}>
              Samuel Ack built Sam&rsquo;s Services on the Placencia peninsula, and still does the work himself.
            </p>
            <p className="meet__body">
              Sam is a proud Maya entrepreneur who grew up knowing what hard work means. Today his son Gary is following in his footsteps, and the business has been featured by Maya Culture-Belize and Hot Off The Press - Belize. It has also received an Award of Appreciation for its work.
            </p>
            <div style={{ marginTop: 16 }}>
              <Pending block>Who presented the award, and when</Pending>
            </div>
            <div className="facts">
              <div className="fact">
                <span className="fact__k">Based in</span>
                <span className="fact__v">Placencia</span>
              </div>
              <div className="fact">
                <span className="fact__k">Serving</span>
                <span className="fact__v">Southern Belize</span>
              </div>
              <div className="fact">
                <span className="fact__k">In business</span>
                <span className="fact__v">{site.yearsInBusiness ? `${site.yearsInBusiness} yrs` : <Pending>Years</Pending>}</span>
              </div>
              <div className="fact">
                <span className="fact__k">Licensed</span>
                <span className="fact__v">
                  <Pending>Licences / certs</Pending>
                </span>
              </div>
            </div>
            <p style={{ marginTop: 28 }}>
              <Link href="/about" className="btn btn--light">
                About Sam&rsquo;s Services <ArrowIcon size={18} />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">Reviews</p>
              <h2 className="section__title" style={{ marginTop: 14 }}>
                In their words
              </h2>
            </div>
            <p className="section__intro">Recommendations left for Sam&rsquo;s Services on Facebook, copied word for word.</p>
          </div>
          <div className="reviews">
            {reviews.map((r) => (
              <ReviewCard key={r.name} r={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="section__title" style={{ marginTop: 14 }}>
                Simple as a phone call
              </h2>
            </div>
          </div>
          <ol className="steps" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li className="step">
              <span className="step__n">1</span>
              <h3>Tell us what&rsquo;s wrong</h3>
              <p>Call, WhatsApp a photo of the problem, or send the quote form. Whatever is easiest.</p>
            </li>
            <li className="step">
              <span className="step__n">2</span>
              <h3>We take a look</h3>
              <p>Sam assesses the job, explains what it needs and gives you a price before work starts.</p>
            </li>
            <li className="step">
              <span className="step__n">3</span>
              <h3>It gets done</h3>
              <p>The work is finished properly, tested, and the site is left clean.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">Who we work for</p>
              <h2 className="section__title" style={{ marginTop: 14 }}>
                Homes to hotels
              </h2>
            </div>
            <p className="section__intro" style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <PinIcon size={20} /> Based in {site.base}, working across {site.region}.
            </p>
          </div>
          <div className="clients">
            {clients.map((c) => (
              <div key={c.t} className="client">
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20 }}>
            <Pending block>Confirm the towns and areas you cover</Pending>
          </div>
        </div>
      </section>

      <CallBand />
    </>
  );
}
