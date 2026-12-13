import type { ReactNode } from "react";
import { toolMetadata } from "../_components/tool-metadata";

export const metadata = toolMetadata("css-gradient-gen");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
