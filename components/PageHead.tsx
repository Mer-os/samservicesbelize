export function PageHead({ eyebrow, title, lede, children }: { eyebrow: string; title: React.ReactNode; lede?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="pagehead">
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="pagehead__title">{title}</h1>
        {lede && <p className="pagehead__lede">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
