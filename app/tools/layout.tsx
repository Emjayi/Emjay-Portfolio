import { type ReactNode } from "react";
import { ToolsShell } from "./_components/tools-shell";

export default function Layout({ children }: { children: ReactNode }) {
  return <ToolsShell>{children}</ToolsShell>;
}
