import Link from "next/link";

const LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g;

type Segment =
  | { kind: "text"; value: string }
  | { kind: "internal"; label: string; href: string }
  | { kind: "external"; label: string; href: string };

function parse(text: string): Segment[] {
  const segments: Segment[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  const re = new RegExp(LINK_RE.source, "g");

  while ((m = re.exec(text)) !== null) {
    if (m.index > last) segments.push({ kind: "text", value: text.slice(last, m.index) });
    const isExternal = /^https?:\/\//.test(m[2]);
    segments.push(
      isExternal
        ? { kind: "external", label: m[1], href: m[2] }
        : { kind: "internal", label: m[1], href: m[2] }
    );
    last = m.index + m[0].length;
  }

  if (last < text.length) segments.push({ kind: "text", value: text.slice(last) });
  return segments;
}

const LINK_CLASS =
  "font-medium text-orange-700 underline decoration-orange-200 underline-offset-2 transition hover:text-orange-900";

export function RichText({ text, className }: { text: string; className?: string }) {
  const segments = parse(text);
  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (seg.kind === "text") return <span key={i}>{seg.value}</span>;
        if (seg.kind === "internal")
          return (
            <Link key={i} href={seg.href} className={LINK_CLASS}>
              {seg.label}
            </Link>
          );
        return (
          <a key={i} href={seg.href} target="_blank" rel="noreferrer" className={LINK_CLASS}>
            {seg.label}
          </a>
        );
      })}
    </span>
  );
}

export function RichParagraph({ text, className }: { text: string; className?: string }) {
  return (
    <p className={className}>
      <RichText text={text} />
    </p>
  );
}
