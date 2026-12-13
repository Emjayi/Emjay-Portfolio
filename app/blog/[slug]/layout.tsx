import type { ReactNode } from "react"
import { getLocale } from "@/lib/locale-server"
import BlogHeader from "@/app/components/blog/BlogHeader"
import styles from "../blog.module.css"

export default function Layout({ children }: { children: ReactNode }) {
  return <div className={styles.shell}>
    <BlogHeader locale={getLocale()} backToBlog />
    {children}
  </div>
}
