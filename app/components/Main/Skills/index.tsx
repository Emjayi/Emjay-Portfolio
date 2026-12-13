import { tech } from "@/content/data"
import Image from "next/image"
import styles from "./skills.module.css"

export default function Skills() {
  return <div className={`w-full grid gap-2 grid-cols-2 lg:grid-cols-4 p-2 sm:p-4 ${styles.grid}`}>
    {tech.map(t => <div key={t.name} className="text-center border-1 rounded-md p-3 m-1 sm:m-2 flex gap-3 sm:gap-4 items-center justify-start dark:bg-zinc-900 dark:border-zinc-800 bg-zinc-300 border-zinc-200 motion-safe:hover:scale-105 transition-transform duration-200 touch-manipulation">
      <Image src={t.image} alt="" width={24} height={24} className="rounded-full dark:bg-white sm:w-[30px] sm:h-[30px] flex-shrink-0" />
      <span dir="ltr" className="text-sm sm:text-base font-medium truncate">{t.name}</span>
    </div>)}
  </div>
}
