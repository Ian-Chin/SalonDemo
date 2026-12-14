import { TeamView } from "@/components/views";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "team");

export default function Page() {
  return <TeamView lang="en" />;
}
