import { AboutView } from "@/components/views";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ms", "about");

export default function Page() {
  return <AboutView lang="ms" />;
}
