import { Wifi } from "lucide-react";

const tickerItems = [
  "✦ NFC One-Tap Sharing",
  "✦ Premium Metal Cards",
  "✦ Eco-Friendly Bamboo",
  "✦ Real-Time Analytics",
  "✦ 15,000+ Happy Clients",
  "✦ Works Worldwide",
  "✦ Free Digital Profile",
  "✦ Lifetime Warranty",
  "✦ No App Required",
  "✦ Fully Customizable",
];

export default function TickerBanner() {
  const items = [...tickerItems, ...tickerItems]; // duplicate for seamless loop

  return (
    <div className="w-full overflow-hidden border-y border-white/5 bg-white/[0.02] py-3.5 relative">
      {/* Fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, var(--bg-primary), transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, var(--bg-primary), transparent)" }} />

      <div className="ticker-track">
        {items.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-6 text-sm font-semibold text-gray-400 whitespace-nowrap"
          >
            {item}
            <span className="w-1 h-1 rounded-full bg-brand-cyan/50 flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
