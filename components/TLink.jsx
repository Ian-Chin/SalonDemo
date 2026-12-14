"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

// Resolved when the new route has rendered, so the view transition
// captures the incoming page instead of a half-loaded one.
let finish = null;

export function TransitionDone() {
  const pathname = usePathname();
  useEffect(() => {
    if (finish) {
      finish();
      finish = null;
    }
  }, [pathname]);
  return null;
}

/** next/link that cross-fades pages with the View Transitions API where supported. */
export default function TLink({ href, onClick, children, ...rest }) {
  const router = useRouter();
  const pathname = usePathname();

  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (typeof document === "undefined" || !document.startViewTransition) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (href === pathname || href.startsWith("#")) return;
    e.preventDefault();
    document.startViewTransition(
      () =>
        new Promise((resolve) => {
          finish = resolve;
          router.push(href);
          setTimeout(resolve, 1200); // never hold the page hostage
        })
    );
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
