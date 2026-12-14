import media from "@/lib/media.json";

/**
 * Responsive photo from /public/media.
 * `name` is a key in lib/media.json (two WebP widths exist for it),
 * or a direct path like "/media/client-photo.jpg".
 */
export default function Photo({ name, alt, sizes = "100vw", priority = false, className, style }) {
  const m = media[name];
  const loading = priority ? { loading: "eager", fetchPriority: "high" } : { loading: "lazy" };
  if (!m) {
    return <img src={name} alt={alt} className={className} style={style} decoding="async" {...loading} />;
  }
  return (
    <img
      src={`/media/${name}-1600.webp`}
      srcSet={`/media/${name}-800.webp 800w, /media/${name}-1600.webp 1600w`}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt}
      className={className}
      style={style}
      decoding="async"
      {...loading}
    />
  );
}
