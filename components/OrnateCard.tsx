import { ReactNode } from "react";

interface OrnateCardProps {
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}

export default function OrnateCard({
  children,
  className = "",
  bordered = true,
}: OrnateCardProps) {
  if (!bordered) {
    return (
      <div className={`relative px-7 py-8 sm:px-9 sm:py-10 ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div className={`ornate-frame relative px-7 py-8 sm:px-9 sm:py-10 ${className}`}>
      <span className="corner-tr" />
      <span className="corner-bl" />
      {children}
    </div>
  );
}
