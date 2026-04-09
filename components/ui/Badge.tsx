interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block font-mono uppercase tracking-[0.1em] text-[11px] text-brand-red px-[10px] py-1 border border-brand-red/30 ${className}`}
      style={{ backgroundColor: "rgba(229, 54, 59, 0.1)" }}
    >
      {children}
    </span>
  );
}
