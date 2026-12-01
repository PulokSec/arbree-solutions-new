/** A project's cover image, or a neutral branded tile when none has been uploaded yet. */
export function ProjectCover({ src, title }: { src: string | null; title: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={title} className="size-full object-cover" />;
  }

  const initials = title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  return (
    <div
      role="img"
      aria-label={title}
      className="flex size-full items-center justify-center bg-gradient-to-br from-primary-soft via-white to-primary/20"
    >
      <span className="text-5xl font-bold tracking-tight text-primary/40 sm:text-6xl" aria-hidden>
        {initials}
      </span>
    </div>
  );
}
