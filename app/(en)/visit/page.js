import { VisitView } from "@/components/views";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "visit");

export default function Page() {
  return <VisitView lang="en" />;
}
