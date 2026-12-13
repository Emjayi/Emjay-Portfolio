"use client"

import { useLocale } from "@/app/components/locale-provider"

import type { CryptoData } from "@/lib/crypto/types"
import { ArrowDown, ArrowUp } from "lucide-react"
import Image from "next/image"

interface CryptoCardProps {
  crypto: CryptoData
}

export default function CryptoCard({ crypto }: CryptoCardProps) {
  const locale = useLocale()
  const tr = (en: string, fa: string) => locale === "fa" ? fa : en

  const priceChangeColor = crypto.priceChangePercentage24h >= 0 ? "text-green-400" : "text-red-400"

  const priceChangeIcon =
    crypto.priceChangePercentage24h >= 0 ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />

  const glowColor =
    crypto.priceChangePercentage24h >= 0
      ? "from-green-400/30 via-green-400/10 to-transparent"
      : "from-red-400/30 via-red-400/10 to-transparent"

  return (
    <div
      className="relative rounded-2xl overflow-hidden motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10 z-0"></div>

      {/* Card content */}
      <div className="bg-white/10 rounded-2xl border border-white/20 p-6 h-full relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative w-10 h-10">
            {crypto.image ? <Image
              src={crypto.image}
              alt=""
              width={40}
              height={40}
              className="rounded-full"
            /> : <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-purple-900/70 text-sm font-bold">
              {crypto.symbol.slice(0, 2).toUpperCase()}
            </span>}
          </div>
          <div>
            <h3 className="font-bold text-white">{crypto.name}</h3>
            <p className="text-white/70 text-sm">{crypto.symbol.toUpperCase()}</p>
          </div>
        </div>

        {/* Price with glow effect */}
        <div className="relative">
          <div className={`absolute inset-0 bg-gradient-radial ${glowColor} opacity-55`}></div>
          <p className="text-2xl font-bold text-white relative z-10">
            <bdi dir="ltr">${crypto.currentPrice.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</bdi>
          </p>
        </div>

        {/* Price change */}
        <div className="mt-4 flex items-center gap-1">
          <div className={`flex items-center ${priceChangeColor}`}>
            {priceChangeIcon}
            <bdi className="font-medium" dir="ltr">{Math.abs(crypto.priceChangePercentage24h).toFixed(2)}%</bdi>
          </div>
          <span className="text-white/70 text-sm">{tr("24h", "۲۴ ساعت")}</span>
        </div>

        {/* Additional stats */}
        <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-white/70">{tr("Market Cap", "ارزش بازار")}</p>
            <p className="text-white font-medium"><bdi dir="ltr">${formatLargeNumber(crypto.marketCap)}</bdi></p>
          </div>
          <div>
            <p className="text-white/70">{tr("Volume (24h)", "حجم معاملات (۲۴ ساعت)")}</p>
            <p className="text-white font-medium"><bdi dir="ltr">${formatLargeNumber(crypto.totalVolume)}</bdi></p>
          </div>
        </div>
      </div>
    </div>
  )
}

function formatLargeNumber(num: number): string {
  if (num >= 1e12) return (num / 1e12).toFixed(2) + "T"
  if (num >= 1e9) return (num / 1e9).toFixed(2) + "B"
  if (num >= 1e6) return (num / 1e6).toFixed(2) + "M"
  if (num >= 1e3) return (num / 1e3).toFixed(2) + "K"
  return num.toString()
}
