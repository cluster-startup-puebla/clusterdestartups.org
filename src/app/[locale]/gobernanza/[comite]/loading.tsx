import { PageSkeleton } from "@/modules/shared/ui/src/components";

export default function Loading() {
  return <PageSkeleton variant="rows" count={5} />;
}
