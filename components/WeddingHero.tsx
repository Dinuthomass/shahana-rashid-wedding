export default function WeddingHero() {
  return (
    <section className="relative pt-20 pb-6 text-center sm:pt-28 sm:pb-20">
      <div className="animate-fade-in-up opacity-0 [animation-fill-mode:forwards]">
        <p className="font-arabic text-2xl leading-relaxed text-gold-bright sm:text-3xl">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
        <p className="mt-2 text-[11px] italic tracking-wide text-gold-soft/90 sm:text-sm">
          In the name of Allah, the Most Gracious, the Most Merciful
        </p>
      </div>

      <p className="animate-fade-in-up mt-10 text-[11px] font-medium uppercase tracking-[0.4em] text-gold-soft opacity-0 [animation-fill-mode:forwards] [animation-delay:0.15s] sm:mt-14 sm:text-xs">
        Wedding Invitation
      </p>

      <h1 className="animate-fade-in-up mt-4 font-script text-6xl leading-[1.15] text-gold-bright text-glow opacity-0 [animation-fill-mode:forwards] [animation-delay:0.3s] sm:text-8xl">
        Shahana
        <span className="mx-3 block font-serif text-2xl italic text-gold-soft sm:mx-6 sm:inline sm:text-3xl">
          &amp;
        </span>
        Rashid
      </h1>

      <div className="animate-fade-in-up mx-auto mt-8 flex max-w-xs items-center justify-center gap-3 opacity-0 [animation-fill-mode:forwards] [animation-delay:0.45s] sm:mt-10">
        <span className="h-px flex-1 bg-gold/40" />
        <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
        <span className="h-px flex-1 bg-gold/40" />
      </div>

      <p className="animate-fade-in-up mt-6 text-lg font-medium tracking-wide text-ivory/90 opacity-0 [animation-fill-mode:forwards] [animation-delay:0.6s] sm:text-2xl">
        Saturday, 6th September 2026
      </p>

      <p className="animate-fade-in-up mx-auto mt-14 max-w-md px-6 text-sm italic leading-relaxed text-ivory/80 opacity-0 [animation-fill-mode:forwards] [animation-delay:0.75s] sm:mt-16 sm:text-lg">
        &ldquo;With hearts full of gratitude and joy, we invite you to witness
        our union — a sacred beginning, blessed by family and cherished by
        all those we hold dear.&rdquo;
      </p>
    </section>
  );
}
