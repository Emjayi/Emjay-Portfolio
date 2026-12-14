import type { ReactNode } from "react"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { getLocale } from "@/lib/locale-server"
export default function Layout({children}:{children:ReactNode}) {
  return <PortfolioPage locale={getLocale()} section="tools">{children}</PortfolioPage>
}
