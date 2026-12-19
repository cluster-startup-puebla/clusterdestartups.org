import { PageSkeleton } from "@/modules/shared/ui/src/components";

export default function Loading() {
  return <PageSkeleton variant="people" count={6} aspect="4 / 5" />;
}
