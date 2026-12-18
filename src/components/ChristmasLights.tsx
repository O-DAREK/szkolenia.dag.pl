"use client";

import { useEffect, useRef, useState } from "react";

// Świąteczne lampki wokół kafelka. Ostatni dzień wyświetlania (czas polski).
// Datę sprawdzamy w przeglądarce, bo strona to statyczny eksport.
const LAST_DAY = "2027-01-06";

const GAP = 7; // odstęp przewodu od zewnętrznej krawędzi kafelka (px)
const RADIUS = 8 + GAP; // zaokrąglenie przewodu: rounded-lg kafelka + odstęp
const SPACING = 30; // docelowa odległość między żarówkami (px)
const COLORS = ["red", "green", "gold", "blue"] as const;
const GROUPS = 3;

function isSeason(now: Date) {
  // en-CA daje format RRRR-MM-DD, więc daty porównujemy jak napisy.
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
  }).format(now);
  return today <= LAST_DAY;
}

type Bulb = { x: number; y: number; angle: number };

// Rozkłada n punktów w równych odstępach po obwodzie zaokrąglonego prostokąta.
function bulbsAround(w: number, h: number): Bulb[] {
  const r = Math.min(RADIUS, w / 2, h / 2);
  const sx = w - 2 * r;
  const sy = h - 2 * r;
  const arc = (Math.PI * r) / 2;
  const perimeter = 2 * sx + 2 * sy + 4 * arc;
  const n = Math.max(4, Math.round(perimeter / SPACING));
  const step = perimeter / n;

  // Odcinki obwodu zgodnie z ruchem wskazówek zegara, od lewego górnego rogu.
  type Seg =
    | { len: number; line: [number, number, number, number]; angle: number }
    | { len: number; arc: [number, number, number] }; // środek x, y, kąt startu
  const segs: Seg[] = [
    { len: sx, line: [r, 0, 1, 0], angle: -90 },
    { len: arc, arc: [w - r, r, -90] },
    { len: sy, line: [w, r, 0, 1], angle: 0 },
    { len: arc, arc: [w - r, h - r, 0] },
    { len: sx, line: [w - r, h, -1, 0], angle: 90 },
    { len: arc, arc: [r, h - r, 90] },
    { len: sy, line: [0, h - r, 0, -1], angle: 180 },
    { len: arc, arc: [r, r, 180] },
  ];

  const out: Bulb[] = [];
  for (let i = 0; i < n; i++) {
    let d = i * step + step / 2;
    for (const s of segs) {
      if (d > s.len) {
        d -= s.len;
        continue;
      }
      if ("line" in s) {
        const [x0, y0, dx, dy] = s.line;
        out.push({ x: x0 + dx * d, y: y0 + dy * d, angle: s.angle });
      } else {
        const [cx, cy, a0] = s.arc;
        const a = a0 + (r > 0 ? (d / r) * (180 / Math.PI) : 0);
        const rad = (a * Math.PI) / 180;
        out.push({ x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad), angle: a });
      }
      break;
    }
  }
  return out;
}

export function ChristmasLights() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    setShow(isSeason(new Date()));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!show || !el) return;
    const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [show]);

  if (!show) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="xmas-lights"
      style={{ inset: -(GAP + 1), borderRadius: RADIUS }}
    >
      {size &&
        bulbsAround(size.w, size.h).map((b, i) => (
          <span
            key={i}
            className="xmas-bulb"
            style={{
              left: b.x,
              top: b.y,
              transform: `translate(-50%, -50%) rotate(${b.angle + 90}deg)`,
            }}
          >
            <span
              className={`xmas-bulb-glass xmas-${COLORS[i % COLORS.length]} xmas-g${i % GROUPS}`}
            />
          </span>
        ))}
    </div>
  );
}
