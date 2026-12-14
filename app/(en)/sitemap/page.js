import { SitemapView } from "@/components/views";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "sitemap");

export default function Page() {
  return <SitemapView lang="en" />;
}
