interface SectionHeadingProps {
  eyebrow: string;
  title: string;
}

export default function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="animate-fade-in-up mb-10 text-center opacity-0 [animation-fill-mode:forwards] sm:mb-14">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.35em] text-gold-soft sm:text-xs">
        {eyebrow}
      </p>
      <h2 className="font-script text-4xl leading-none text-gold-bright text-glow sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}
