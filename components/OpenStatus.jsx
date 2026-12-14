"use client";

import { useEffect, useState } from "react";
import { site, copy, fill, fmtTime } from "@/lib/site";

const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };

function nowAtSalon() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: site.timezone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const o = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return { day: o.weekday.slice(0, 3).toLowerCase(), mins: +o.hour * 60 + +o.minute };
}

export function status(lang) {
  const t = copy(lang);
  const n = nowAtSalon();
  const today = site.hours[n.day];
  if (today && n.mins >= toMin(today[0]) && n.mins < toMin(today[1])) {
    return { open: true, text: fill(t.visit.open, { time: fmtTime(today[1], lang) }), day: n.day };
  }
  const start = DAYS.indexOf(n.day);
  for (let i = 0; i < 8; i++) {
    const d = DAYS[(start + i) % 7];
    const h = site.hours[d];
    if (!h || (i === 0 && n.mins >= toMin(h[0]))) continue;
    const day = i === 0 ? t.visit.today : i === 1 ? t.visit.tomorrow : t.days[d];
    return { open: false, text: fill(t.visit.closed, { day, time: fmtTime(h[0], lang) }), day: n.day };
  }
  return { open: false, text: "", day: n.day };
}

/** Live "open now" line, computed in the browser in the salon's time zone. */
export default function OpenStatus({ lang }) {
  const [s, setS] = useState(null);
  useEffect(() => {
    const tick = () => setS(status(lang));
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, [lang]);
  return (
    <p className="status" data-open={s ? String(s.open) : undefined} aria-live="polite">
      {s ? s.text : " "}
    </p>
  );
}

/** Marks today's row in the hours table after hydration. */
export function TodayMarker() {
  useEffect(() => {
    const { day } = nowAtSalon();
    document.querySelectorAll(`[data-day="${day}"]`).forEach((el) => el.setAttribute("aria-current", "date"));
  }, []);
  return null;
}
