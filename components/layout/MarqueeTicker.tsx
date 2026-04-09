import { MARQUEE_TEXT } from "@/lib/constants";

export default function MarqueeTicker() {
  const repeated = MARQUEE_TEXT.repeat(4);

  return (
    <div className="w-full overflow-hidden border-t border-border py-4">
      <div className="marquee-track">
        <span className="font-mono text-[13px] text-text-muted tracking-[0.08em] whitespace-nowrap pr-0">
          {repeated}
        </span>
        <span className="font-mono text-[13px] text-text-muted tracking-[0.08em] whitespace-nowrap pr-0">
          {repeated}
        </span>
      </div>
    </div>
  );
}
