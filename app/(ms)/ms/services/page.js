import { ServicesView } from "@/components/views";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ms", "services");

export default function Page() {
  return <ServicesView lang="ms" />;
}
