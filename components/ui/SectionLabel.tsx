interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <p
      className={`font-mono text-brand-red uppercase tracking-[0.15em] text-[12px] mb-4 ${className}`}
    >
      {children}
    </p>
  );
}
