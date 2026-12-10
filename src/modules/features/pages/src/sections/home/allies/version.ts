export const ALLIES_VERSIONS = ["v1", "v2"] as const;

export type AlliesVersionId = (typeof ALLIES_VERSIONS)[number];

/** Active allies band. Swap this id to mount the logo cloud. */
export const ALLIES_VERSION: AlliesVersionId = "v1";
