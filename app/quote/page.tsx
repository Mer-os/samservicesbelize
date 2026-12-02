import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { WhatsAppIcon } from "@/components/icons";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a quote",
  description: "Tell Sam's Services about the job and get a quote for electrical, AC, plumbing or handyman work in Southern Belize.",
};

const apiEnabled = process.env.PREVIEW_EXPORT !== "1";

export default function QuotePage() {
  return (
    <>
      <PageHead eyebrow="Request a quote" title="Tell us about the job" lede="A few details now saves a trip later. Your request opens in WhatsApp, ready to send, so you can add photos of the problem." />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap quote">
          <form className="form" data-quote data-api={apiEnabled ? "1" : "0"} action="#" method="post">
            <div className="row2">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input className="input" id="name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone or WhatsApp</label>
                <input className="input" id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 622-0000" required />
              </div>
            </div>
            <fieldset className="field">
              <legend>What do you need?</legend>
              <div className="chips" style={{ marginTop: 8 }}>
                {services.map((s) => (
                  <label key={s.slug} className="chip">
                    <input type="checkbox" name="service" value={s.name} />
                    <span>{s.name}</span>
                  </label>
                ))}
                <label className="chip">
                  <input type="checkbox" name="service" value="Not sure" />
                  <span>Not sure</span>
                </label>
              </div>
            </fieldset>
            <div className="row2">
              <div className="field">
                <label htmlFor="location">Where is the job?</label>
                <input className="input" id="location" name="location" placeholder="Town or area" />
              </div>
              <div className="field">
                <label htmlFor="timing">When?</label>
                <select className="input" id="timing" name="timing" defaultValue="">
                  <option value="" disabled>
                    Choose one
                  </option>
                  <option>Urgent, as soon as possible</option>
                  <option>This week</option>
                  <option>This month</option>
                  <option>Just planning</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="details">What&rsquo;s going on?</label>
              <textarea className="input" id="details" name="details" placeholder="Describe the problem or the job. Brand and model of the unit helps if you have it." required />
            </div>
            <div className="form__submit">
              <button type="submit" className="btn btn--wa">
                <WhatsAppIcon /> Send request on WhatsApp
              </button>
              <p className="form__note">Your details are only used to reply to this request.</p>
              <p className="form__status" data-status hidden>
                Your request is ready in WhatsApp. Press send there, and attach photos if you have them. If WhatsApp did not open,{" "}
                <a data-wa-link href="#" target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
                  open it here
                </a>
                .
              </p>
            </div>
          </form>

          <aside className="aside-card">
            <p className="eyebrow eyebrow--light">Rather talk?</p>
            <h2>Call Sam directly</h2>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="phone">
                {p.display}
              </a>
            ))}
            <p>For anything urgent, like no power or water where it shouldn&rsquo;t be, a call is fastest.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
