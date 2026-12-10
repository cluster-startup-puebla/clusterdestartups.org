import type { AlliesProps } from "./types";
import { ALLIES_VERSION } from "./version";
import { alliesVersions } from "./versions";

const activeAllies = alliesVersions[ALLIES_VERSION];

export function Allies(props: AlliesProps) {
  const Component = activeAllies.Component;
  return <Component {...props} />;
}
