import { createPageMetadata } from "@/lib/seo/metadata";
import { getSolution } from "@/content/solutions";
import { SolutionPage } from "@/components/solutions/solution-page";

const solution = getSolution("workforce-compliance")!;

export const metadata = createPageMetadata({
  title: solution.seoTitle,
  description: solution.seoDescription,
  path: "/solutions/workforce-compliance",
});

export default function WorkforceCompliancePage() {
  return <SolutionPage solution={solution} />;
}
