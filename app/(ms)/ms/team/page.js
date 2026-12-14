import { TeamView } from "@/components/views";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ms", "team");

export default function Page() {
  return <TeamView lang="ms" />;
}
