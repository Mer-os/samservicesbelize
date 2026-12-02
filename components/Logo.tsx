import Link from "next/link";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className={`logo logo--${tone}`} aria-label="Sam's Services home">
      <span className="logo__mark">
        <img src="/images/mark.webp" alt="" width={240} height={262} />
      </span>
      <span className="logo__words">
        <span className="logo__name">Sam&rsquo;s Services</span>
        <span className="logo__sub">Repairs &amp; Installs</span>
      </span>
    </Link>
  );
}
