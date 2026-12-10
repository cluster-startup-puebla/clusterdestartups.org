import type { ReactNode } from "react";

export interface AllyLogo {
  src: string;
  alt: string;
  /** Height utilities. The default matches a square or crest. Wordmarks override it so the cap height matches. */
  frame?: string;
}

export interface AllyCluster {
  logos: AllyLogo[];
  /** Lockups need more air than crests. */
  roomy?: boolean;
}

export type AllyItem = AllyLogo | AllyCluster;

export interface AlliesProps {
  label: string;
  logos: AllyItem[];
}

export interface AlliesVersion {
  id: string;
  Component: (props: AlliesProps) => ReactNode;
}

export function isCluster(item: AllyItem): item is AllyCluster {
  return "logos" in item;
}

export function flattenAllies(items: AllyItem[]): AllyLogo[] {
  return items.flatMap((item) => (isCluster(item) ? item.logos : [item]));
}
