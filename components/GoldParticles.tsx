const particles = [
  { top: "8%", left: "6%", size: 3, delay: "0s" },
  { top: "22%", left: "92%", size: 2, delay: "1.2s" },
  { top: "48%", left: "4%", size: 2, delay: "2.1s" },
  { top: "63%", left: "95%", size: 3, delay: "0.6s" },
  { top: "84%", left: "8%", size: 2, delay: "1.8s" },
];

/**
 * A handful of tiny, slowly drifting gold sparkles layered above the
 * background artwork. Intentionally sparse and subtle.
 */
export default function GoldParticles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[1] overflow-hidden">
      {particles.map((p, i) => (
        <span
          key={i}
          className="particle animate-drift"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
