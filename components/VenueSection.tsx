import { MapPin } from "lucide-react";
import OrnateCard from "./OrnateCard";
import SectionHeading from "./SectionHeading";

// Used only for the embedded map preview (the "Open Google Maps" button below
// links straight to the real venue pin).
const VENUE_QUERY = "Thrikkavu, Ponnani, Kerala";
const GOOGLE_MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  VENUE_QUERY
)}&output=embed`;
// Real venue pin shared by the family.
const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/ATvBbKrc9ZpaQVye8?g_st=iw";

export default function VenueSection() {
  return (
    <section className="relative px-4 pt-14 pb-2 sm:py-20">
      <SectionHeading eyebrow="Find Your Way" title="The Venue" />

      <div className="mx-auto max-w-2xl">
        <OrnateCard bordered={false} className="text-center">
          <h3 className="font-serif text-2xl font-semibold text-gold-bright sm:text-3xl">
            Mass Auditorium
          </h3>
          <p className="mt-2 text-sm text-ivory/80">Thrikkavu, Ponnani</p>
          <p className="text-xs italic text-gold-soft/80">
            Malappuram District, Kerala, India
          </p>

          <div className="mt-7 overflow-hidden border border-gold/40">
            <iframe
              title="Venue location on Google Maps"
              src={GOOGLE_MAPS_EMBED_SRC}
              width="100%"
              height="220"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[15%]"
            />
          </div>

          <a
            href={GOOGLE_MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-dark shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-colors hover:bg-gold-bright"
          >
            <MapPin className="h-4 w-4" strokeWidth={2} />
            Open Google Maps
          </a>
        </OrnateCard>
      </div>
    </section>
  );
}
