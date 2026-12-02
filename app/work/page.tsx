import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { Img } from "@/components/Img";
import { photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our work",
  description: "Recent renovation, electrical, AC, refrigeration and plumbing jobs by Sam's Services in Southern Belize.",
};

const brown = [photos.brownTub, photos.brownLaundry, photos.brownClient, photos.brownCheck];
const more = [photos.generator, photos.minisplit, photos.iceMachine, photos.renovation, photos.award];

export default function WorkPage() {
  return (
    <>
      <PageHead eyebrow="Our work" title="The job log" lede="Photos straight from recent jobs. Every one of them is Sam's crew, on site." />

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="project">
            <div className="project__head">
              <p className="eyebrow">Featured project &middot; December 2025</p>
              <h2 className="section__title" style={{ marginTop: 12 }}>
                Bathroom and laundry renovation
              </h2>
              <p className="section__intro" style={{ marginTop: 14 }}>
                A full refit for homeowner Connie Brown: new tile throughout, a corner tub, a hardwood vanity and sink cabinet, plumbing for the laundry, and a stacked washer and dryer wired in and tested.
              </p>
            </div>
            <figure className="job project__wide" style={{ margin: 0 }}>
              <Img photo={photos.brownVanity} sizes="(min-width: 1040px) 60vw, 100vw" />
              <figcaption>
                <span className="job__trade">{photos.brownVanity.trade}</span>
                <span className="job__cap">{photos.brownVanity.caption}</span>
              </figcaption>
            </figure>
          </div>
          <div className="gallery gallery--four" style={{ marginTop: 20 }}>
            {brown.map((p) => (
              <figure key={p.src} className="job">
                <Img photo={p} sizes="(min-width: 1040px) 25vw, (min-width: 700px) 50vw, 100vw" />
                <figcaption>
                  <span className="job__trade">{p.trade}</span>
                  <span className="job__cap">{p.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <p className="eyebrow" style={{ marginBottom: 24 }}>
            More from the job log
          </p>
          <div className="gallery">
            {more.map((p) => (
              <figure key={p.src} className="job">
                <Img photo={p} sizes="(min-width: 1040px) 33vw, (min-width: 700px) 50vw, 100vw" />
                <figcaption>
                  <span className="job__trade">{p.trade}</span>
                  <span className="job__cap">{p.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CallBand title="Have a job like these?" />
    </>
  );
}
