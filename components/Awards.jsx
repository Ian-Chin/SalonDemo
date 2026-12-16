import { site, copy, tx } from "@/lib/site";

/* Laurel branch: leaves set along a gentle arc. Mirrored for the right side. */
export function Laurel({ flip = false, className = "" }) {
  const leaves = Array.from({ length: 7 }, (_, i) => {
    const a = (200 + i * 19) * (Math.PI / 180);
    const x = 30 + Math.cos(a) * 22;
    const y = 30 - Math.sin(a) * 22;
    const rot = 200 + i * 19 + 50;
    return <ellipse key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} rx="5.2" ry="2.2" transform={`rotate(${-rot} ${x.toFixed(2)} ${y.toFixed(2)})`} />;
  });
  return (
    <svg className={`laurel ${className}`} viewBox="0 0 34 60" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M30 56 C 12 46, 6 30, 12 8" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <g fill="currentColor">{leaves}</g>
    </svg>
  );
}

/* Gold foil seal: scalloped rim, ring text, laurel and star at the centre. */
function Seal({ id, ring, year }) {
  const pts = Array.from({ length: 48 }, (_, i) => {
    const r = i % 2 ? 46 : 50;
    const a = (i / 48) * Math.PI * 2;
    return `${(50 + Math.cos(a) * r).toFixed(2)},${(50 + Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");
  return (
    <svg className="seal" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={`foil-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3a1" />
          <stop offset="0.35" stopColor="#c99a3c" />
          <stop offset="0.6" stopColor="#f3d98b" />
          <stop offset="1" stopColor="#9a6c22" />
        </linearGradient>
        <path id={`ring-${id}`} d="M50,50 m-33,0 a33,33 0 1,1 66,0 a33,33 0 1,1 -66,0" />
      </defs>
      <polygon points={pts} fill={`url(#foil-${id})`} />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#7d5518" strokeOpacity="0.55" strokeWidth="0.8" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="#7d5518" strokeOpacity="0.55" strokeWidth="0.8" />
      <text className="seal__ring" fill="#5e3f10">
        <textPath href={`#ring-${id}`} startOffset="0">{ring}</textPath>
      </text>
      <path d="M50 34 l3.2 6.6 7.2 1 -5.2 5 1.3 7.2 -6.5 -3.4 -6.5 3.4 1.3 -7.2 -5.2 -5 7.2 -1z" fill="#6b4813" />
      <text x="50" y="66" textAnchor="middle" className="seal__year" fill="#5e3f10">{year}</text>
    </svg>
  );
}

/* Small inline badge for running text: laurels either side of a title. */
export function AwardBadge({ award, lang }) {
  return (
    <span className="abadge">
      <Laurel />
      <span className="abadge__text">
        <span className="abadge__title">{tx(award.short || award.title, lang)}</span>
        <span className="abadge__by">{award.issuer} · {award.year}</span>
      </span>
      <Laurel flip />
    </span>
  );
}

/* ---------- Awards: certificates pinned on a green wall ---------- */
export default function Awards({ lang }) {
  const t = copy(lang).awards;
  if (!site.awards?.length) return null;
  return (
    <section className="awards" aria-labelledby="awards-title">
      <div className="awards__head wrap">
        <p className="awards__eyebrow">{t.eyebrow}</p>
        <h2 id="awards-title" className="h2">{t.title}</h2>
        <p className="awards__lead">{t.lead}</p>
      </div>
      <ul role="list" className="awards__list wrap">
        {site.awards.map((a, i) => (
          <li key={a.id} className="cert" data-kind={a.kind}>
            <div className="cert__frame">
              <p className="cert__issuer">{a.issuer}</p>
              <p className="cert__kind">{a.kind === "award" ? t.award : t.cert}</p>
              <h3 className="cert__title">{tx(a.title, lang)}</h3>
              <p className="cert__to">
                <span>{t.to}</span>
                {a.to}
              </p>
              <div className="cert__foot">
                <div className="cert__sign">
                  <span className="cert__sig">{a.signedBy}</span>
                  <span className="cert__role">{tx(a.signedRole, lang)}</span>
                </div>
                <Seal id={`${a.id}-${i}`} ring={a.ring} year={a.year} />
              </div>
              <p className="cert__no">{t.no} {a.no}</p>
            </div>
            {a.kind === "award" && <span className="cert__ribbon" aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </section>
  );
}
