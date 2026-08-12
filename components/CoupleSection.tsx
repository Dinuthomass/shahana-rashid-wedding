import OrnateCard from "./OrnateCard";
import SectionHeading from "./SectionHeading";

interface FamilyMember {
  role: "Bride" | "Groom";
  name: string;
  relation: string;
  parents: string;
  address: string;
  phone?: string;
  location: string;
}

const couple: FamilyMember[] = [
  {
    role: "Bride",
    name: "Shahana",
    relation: "Daughter of",
    parents: "Mr. Abdul Latheef & Mrs. Houlath Latheef",
    address: "Shahana Manzil, P.O. Ponnani, Malappuram Dt.",
    phone: "8086848380",
    location: "Malappuram, Kerala, India",
  },
  {
    role: "Groom",
    name: "Rashid",
    relation: "Son of",
    parents: "Mr. Hassan & Mrs. Shameera Hassan",
    address: "Manamkandath House, P.O. Kadavallur, Thrissur Dt.",
    location: "Thrissur, Kerala, India",
  },
];

export default function CoupleSection() {
  return (
    <section className="relative px-4 py-8 sm:py-20">
      <SectionHeading eyebrow="Together With Their Families" title="The Couple" />

      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
        {couple.map((member) => (
          <OrnateCard key={member.role} bordered={true} className="text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-gold-soft">
              {member.role}
            </p>
            <h3 className="mt-3 font-script text-4xl text-gold-bright sm:text-5xl">
              {member.name}
            </h3>
            <p className="mt-4 text-sm text-ivory/70">{member.relation}</p>
            <p className="mt-1 text-sm leading-relaxed text-ivory/90 sm:text-base">
              {member.parents}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ivory/70 sm:text-sm">
              {member.address}
            </p>
            {/* {member.phone && (
              <p className="mt-1 text-xs leading-relaxed text-ivory/70 sm:text-sm">
                Ph: {member.phone}
              </p>
            )} */}
            {/* <p className="mt-4 text-xs italic tracking-wide text-gold-soft/80">
              {member.location}
            </p> */}
          </OrnateCard>
        ))}
      </div>
    </section>
  );
}
