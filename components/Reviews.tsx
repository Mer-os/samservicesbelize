import type { Review } from "@/lib/site";

export function ReviewCard({ r }: { r: Review }) {
  const rest = r.text.startsWith(r.highlight) ? r.text.slice(r.highlight.length).trim() : r.text;
  const lead = r.highlight;
  return (
    <figure className="review">
      <span className="review__mark" aria-hidden>&ldquo;</span>
      <blockquote>
        <p className="review__lead">{lead}</p>
        <p className="review__text">{rest}</p>
      </blockquote>
      <figcaption className="review__by">
        <strong>{r.name}</strong>
        <span>
          {r.source} &middot; {r.date}
        </span>
      </figcaption>
    </figure>
  );
}
