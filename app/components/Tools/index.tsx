import Link from "next/link"
import { Button } from "../ui/button"
import { localPath, type Locale } from "@/lib/locale"
import { toolbox } from "@/lib/toolbox/catalog"

export default function HomeTools({ locale }: { locale: Locale }) {
  const fa=locale==="fa"
  return <section aria-labelledby="home-tools-title" className="flex w-full flex-col items-center gap-5">
    <h2 id="home-tools-title" className="text-3xl">{fa?"ابزارهای کار با هوش مصنوعی":"Tools for AI workflows"}</h2>
    <div className="hidden w-full flex-wrap justify-center gap-2 md:flex">
      {toolbox.slice(0,5).map(item=><Button key={item.id} asChild variant="outline">
        <Link prefetch={false} href={localPath("/tools/"+item.id,locale)}>{item[locale].title}</Link>
      </Button>)}
    </div>
    <div className="flex flex-wrap justify-center gap-2">
      <Button asChild variant="outline" className="rounded-full"><Link href={localPath("/tools",locale)}>{fa?"همهٔ ابزارها":"Browse all tools"}</Link></Button>
      <Button asChild variant="outline" className="rounded-full"><Link href={localPath("/skills",locale)}>{fa?"مهارت‌های ایجنت":"Agent Skills"}</Link></Button>
    </div>
  </section>
}
