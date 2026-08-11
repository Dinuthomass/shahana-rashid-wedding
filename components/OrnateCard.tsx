import { ReactNode } from "react";

interface OrnateCardProps {
  children: ReactNode;
  className?: string;
}

export default function OrnateCard({ children, className = "" }: OrnateCardProps) {
  return (
    <div className={`ornate-frame relative px-7 py-8 sm:px-9 sm:py-10 ${className}`}>
      <span className="corner-tr" />
      <span className="corner-bl" />
      {children}
    </div>
  );
}
