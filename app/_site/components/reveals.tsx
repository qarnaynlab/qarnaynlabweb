"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { scope, watchReveals } from "../motion";

/**
 * Fades every [data-r] element up as it enters the view, on every page.
 * Lives in the root layout and runs again on each route change, so a new page
 * needs nothing extra. Renders nothing.
 */
export function Reveals() {
  const pathname = usePathname();
  useEffect(() => {
    const s = scope();
    watchReveals(s);
    return () => s.dispose();
  }, [pathname]);
  return null;
}
