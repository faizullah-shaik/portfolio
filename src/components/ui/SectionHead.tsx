export default function SectionHead({
  index,
  label,
  title,
  accent,
  id,
  className = "",
}: {
  index: string;
  label: string;
  title: string;
  accent: string;
  id?: string;
  className?: string;
}) {
  return (
    <header className={className}>
      <p className="tag rv">
        {index} — {label}
      </p>
      <h2 className="h-sec" id={id}>
        <span className="rv-mask">
          <span>
            {title} <em>{accent}</em>
          </span>
        </span>
      </h2>
    </header>
  );
}
