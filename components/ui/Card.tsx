"use client";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  redAccent?: "left" | "top" | "none";
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
}: CardProps) {
  return (
    <div
      className={`bg-bg-surface border border-border p-8 relative group transition-all duration-200 ${
        hover
          ? "hover:bg-bg-elevated hover:border-l-brand-red cursor-default"
          : ""
      } ${className}`}
      style={
        hover
          ? {
              borderLeftColor: "transparent",
            }
          : undefined
      }
      onMouseEnter={(e) => {
        if (hover) {
          (e.currentTarget as HTMLElement).style.borderLeftColor = "#e5363b";
        }
      }}
      onMouseLeave={(e) => {
        if (hover) {
          (e.currentTarget as HTMLElement).style.borderLeftColor = "#2e2e2e";
        }
      }}
    >
      {children}
    </div>
  );
}
