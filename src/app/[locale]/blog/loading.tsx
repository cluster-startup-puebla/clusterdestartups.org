import { PageSkeleton } from "@/modules/shared/ui/src/components";

export default function Loading() {
  return <PageSkeleton variant="cards" count={6} />;
}
