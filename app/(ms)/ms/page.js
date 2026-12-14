import { HomeView } from "@/components/views";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ms", "home");

export default function Page() {
  return <HomeView lang="ms" />;
}
