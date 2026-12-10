import type { AlliesVersionId } from "../version";
import type { AlliesVersion } from "../types";
import { alliesV1 } from "./v1";
import { alliesV2 } from "./v2";

export const alliesVersions: Record<AlliesVersionId, AlliesVersion> = {
  v1: alliesV1,
  v2: alliesV2,
};
