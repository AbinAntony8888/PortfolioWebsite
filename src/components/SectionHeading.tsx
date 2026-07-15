export default function SectionHeading({
  index,
  title,
  accent = "text-brand",
}: {
  index: string;
  title: string;
  accent?: string;
}) {
  return (
    <div className="mb-12 flex items-baseline gap-3">
      <span className={`font-mono text-sm tracking-wider ${accent}`}>
        {index}
      </span>
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-gray-900 dark:text-white md:text-3xl">
        {title}
      </h2>
      <span className="h-px flex-1 bg-gradient-to-r from-black/15 to-transparent dark:from-white/15" />
    </div>
  );
}
