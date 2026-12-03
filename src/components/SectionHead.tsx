interface SectionHeadProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHead({
  index,
  eyebrow,
  title,
  subtitle,
}: SectionHeadProps) {
  return (
    <div className="sec-head">
      <span className="sec-eye">
        <b>{index}</b>
        <i>/</i>
        {eyebrow}
      </span>
      <h3 className="title">{title}</h3>
      {subtitle ? <p className="subtitle">{subtitle}</p> : null}
    </div>
  );
}
