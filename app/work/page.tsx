import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { Img } from "@/components/Img";
import { Pending } from "@/components/Pending";
import { photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our work",
  description: "Recent electrical, AC, refrigeration and renovation jobs by Sam's Services in Southern Belize.",
};

const items = [photos.generator, photos.minisplit, photos.iceMachine, photos.renovation, photos.award];

export default function WorkPage() {
  return (
    <>
      <PageHead eyebrow="Our work" title="The job log" lede="Photos straight from recent jobs. Every one of them is Sam's crew, on site." />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="gallery">
            {items.map((p) => (
              <figure key={p.src} className="job">
                <Img photo={p} sizes="(min-width: 1040px) 33vw, (min-width: 700px) 50vw, 100vw" />
                <figcaption>
                  <span className="job__trade">{p.trade}</span>
                  <span className="job__cap">{p.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <Pending block>More job photos, ideally before and after shots, with the town and type of job for each</Pending>
          </div>
        </div>
      </section>
      <CallBand title="Have a job like these?" />
    </>
  );
}
