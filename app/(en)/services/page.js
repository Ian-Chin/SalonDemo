import { ServicesView } from "@/components/views";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "services");

export default function Page() {
  return <ServicesView lang="en" />;
}
