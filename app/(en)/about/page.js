import { AboutView } from "@/components/views";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "about");

export default function Page() {
  return <AboutView lang="en" />;
}
