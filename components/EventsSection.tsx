import { Calendar, Clock, MapPin } from "lucide-react";
import OrnateCard from "./OrnateCard";
import SectionHeading from "./SectionHeading";

interface WeddingEvent {
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
}

const events: WeddingEvent[] = [
  {
    title: "Nikah",
    date: "Saturday, 5th September 2026",
    time: "6:00 PM",
    venue: "Mass Auditorium",
    city: "Thrikkavu, Ponnani",
  },
  {
    title: "Marriage Function",
    date: "Sunday, 6th September 2026",
    time: "10:00 AM",
    venue: "Mass Auditorium",
    city: "Thrikkavu, Ponnani",
  },
];

const rowIcon = "h-4 w-4 shrink-0 text-gold";

export default function EventsSection() {
  return (
    <section className="relative px-4 py-8 sm:py-20">
      <SectionHeading eyebrow="Join Us On Our Special Day" title="Marriage Functions" />

      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
        {events.map((event) => (
          <OrnateCard key={event.title} bordered={true}>
            <h3 className="text-center font-script text-3xl text-gold-bright sm:text-4xl">
              {event.title}
            </h3>
            <div className="gold-divider my-5" />

            <div className="mx-auto w-fit space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className={rowIcon} strokeWidth={1.5} />
                <div>
                  <p className="text-[13px] font-medium uppercase tracking-[0.3em] text-gold-soft">
                    Date
                  </p>
                  <p className="mt-1 text-[16px] font-medium text text-ivory/90 sm:text-base">{event.date}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className={rowIcon} strokeWidth={1.5} />
                <div>
                  <p className="text-[13px] font-medium uppercase tracking-[0.3em] text-gold-soft">
                    Time
                  </p>
                  <p className="mt-1 text-[16px] font-medium text text-ivory/90 sm:text-base">{event.time}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className={rowIcon} strokeWidth={1.5} />
                <div>
                  <p className="text-[13px] font-medium uppercase tracking-[0.3em] text-gold-soft">
                    Venue
                  </p>
                  <p className="mt-1 text-[16px] font-medium text text-ivory/90 sm:text-base">{event.venue}</p>
                  <p className="text-[13px] italic text-gold-soft/80">{event.city}</p>
                </div>
              </div>
            </div>
          </OrnateCard>
        ))}
      </div>
    </section>
  );
}
