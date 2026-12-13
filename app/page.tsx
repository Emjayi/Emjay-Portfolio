import Home from "./home-client"
import { generateMetadata } from "@/lib/seo-utils"
import { siteDescription } from "@/lib/site"

export const metadata = generateMetadata({
  title: "Full-Stack Developer & Product Designer", description: siteDescription, canonical: "/", type: "profile",
})

export default Home
