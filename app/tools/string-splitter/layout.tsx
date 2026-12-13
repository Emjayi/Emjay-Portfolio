import type { ReactNode } from "react";
import { toolMetadata } from "../_components/tool-metadata";

export const metadata = toolMetadata("string-splitter");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
