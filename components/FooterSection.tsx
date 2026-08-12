import GuestWishes from "./GuestWishes";
import WishingWell from "./WishingWell";

export default function FooterSection() {
  return (
    <footer className="relative pb-24 pt-4 text-center sm:pb-32 sm:pt-20">
      <GuestWishes />
      {/* <WishingWell /> */}

      <div className="px-4">
        <h2 className="font-script text-4xl text-gold-bright text-glow sm:text-5xl">
          Thank You
        </h2>
        <p className="mx-auto mt-5 max-w-sm text-sm italic leading-relaxed text-ivory/80 sm:text-base">
          We are grateful for your love, prayers, and presence on this blessed
          occasion.
        </p>

        <div className="mx-auto mt-8 flex max-w-xs items-center justify-center gap-3">
          <span className="h-px flex-1 bg-gold/40" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px flex-1 bg-gold/40" />
        </div>

        {/* <p className="mt-8 font-script text-3xl text-gold-bright sm:text-4xl">
          Shahana &amp; Rashid
        </p> */}
      </div>
    </footer>
  );
}
