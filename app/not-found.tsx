import Link from "next/link";
import { PageHead } from "@/components/PageHead";

export default function NotFound() {
  return (
    <PageHead eyebrow="404" title="This page took the day off" lede="The page you're looking for doesn't exist.">
      <p style={{ marginTop: 24 }}>
        <Link href="/" className="btn btn--navy">Back to home</Link>
      </p>
    </PageHead>
  );
}
