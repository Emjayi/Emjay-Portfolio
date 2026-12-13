import type { ReactNode } from "react";
import { toolMetadata } from "../_components/tool-metadata";

export function generateMetadata() { return toolMetadata("pomodoro"); }

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
