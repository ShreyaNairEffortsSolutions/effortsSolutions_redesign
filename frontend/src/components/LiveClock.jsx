import React, { useEffect, useState } from "react";

// LiveClock — shows real local time for the given IANA time zone.
// Initialiser is hydration-safe.
export default function LiveClock({ timeZone = "Asia/Dubai", showSeconds = false }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : undefined,
    hour12: false
  });

  return (
    <span suppressHydrationWarning className="numeric-mark text-[12px] tracking-[0.18em]">
      {fmt.format(now)}
    </span>
  );
}
