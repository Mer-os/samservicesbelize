import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { ReviewCard } from "@/components/Reviews";
import { WhatsAppIcon } from "@/components/icons";
import { press, reviews, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What clients and the press say about Sam's Services in Placencia and Southern Belize.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHead eyebrow="Reviews" title="In our clients' words" lede="Real recommendations from real clients, copied word for word from Facebook." />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="reviews">
            {reviews.map((r) => (
              <ReviewCard key={r.name} r={r} />
            ))}
          </div>
          <div className="review-ask">
            <p>Worked with Sam? A few lines on WhatsApp helps the next client decide.</p>
            <a href={waLink("Hi Sam, here is a short review of the work you did for me: ")} target="_blank" rel="noopener" className="btn btn--wa">
              <WhatsAppIcon /> Send a review
            </a>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow eyebrow--light">In the news</p>
              <h2 className="section__title" style={{ marginTop: 14 }}>
                Featured in the press
              </h2>
            </div>
          </div>
          <div className="press">
            {press.map((p) => (
              <article key={p.outlet} className="press__item">
                <p className="press__meta">
                  <strong>{p.outlet}</strong> &middot; {p.date}
                </p>
                <h3 className="press__title">{p.title}</h3>
                <blockquote className="press__quote">&ldquo;{p.quote}&rdquo;</blockquote>
                <p className="press__by">{p.quoteBy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CallBand />
    </>
  );
}
