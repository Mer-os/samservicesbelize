import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { Img } from "@/components/Img";
import { Pending } from "@/components/Pending";
import { WhatsAppIcon } from "@/components/icons";
import { photos, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What clients say about Sam's Services in Placencia and Southern Belize.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHead eyebrow="Reviews" title="In our clients' words" lede="Real reviews from real clients only. We are collecting them now." />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap split">
          <div className="review-empty">
            <Pending block>3 to 6 client reviews, with name (or initials) and town, and permission to publish</Pending>
            <h3>Reviews are on the way</h3>
            <p>
              We would rather show nothing than show something made up. Once clients have shared their experience, their words will appear here.
            </p>
            <p>Have you worked with Sam? A few lines on WhatsApp would mean a lot.</p>
            <div>
              <a href={waLink("Hi Sam, here is a short review of the work you did for me: ")} target="_blank" rel="noopener" className="btn btn--wa">
                <WhatsAppIcon /> Send a review
              </a>
            </div>
          </div>
          <figure className="job" style={{ margin: 0 }}>
            <Img photo={photos.awardCrop} sizes="(min-width: 1040px) 45vw, 100vw" />
            <figcaption>
              <span className="job__trade">Recognition</span>
              <span className="job__cap">Sam with the Award of Appreciation presented to Sam&rsquo;s Services</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <CallBand />
    </>
  );
}
