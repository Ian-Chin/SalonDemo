/** Initials disc for a reviewer. Tone is stable per name, so it never flickers between renders. */
export default function Avatar({ name, className = "" }) {
  const initials = name.split(/\s+/).map((w) => w[0]).join("").replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return (
    <span className={`avatar ${className}`} data-tone={h % 5} aria-hidden="true">{initials}</span>
  );
}
