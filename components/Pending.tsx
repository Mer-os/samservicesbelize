// Placeholder for facts still to be confirmed by Sam.
// Inline: shows "XX" in place of the value. Block: a note kept in the code only.
// The `children` text says what is missing, so it's easy to find and fill in.
export function Pending({ block = false }: { children?: React.ReactNode; block?: boolean }) {
  if (block) return null;
  return <span className="tbc">XX</span>;
}
