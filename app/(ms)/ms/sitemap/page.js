import { SitemapView } from "@/components/views";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ms", "sitemap");

export default function Page() {
  return <SitemapView lang="ms" />;
}
