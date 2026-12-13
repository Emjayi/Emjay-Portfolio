import CryptoTracker from "@/app/components/crypto/crypto-tracker"

export default function CryptoTrackerPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8 md:p-8"
      style={{ background: "radial-gradient(ellipse at 86% 12%, #432659 0%, transparent 50%), linear-gradient(150deg, #17111e 0%, #0d0a12 70%)" }}>
      <CryptoTracker />
    </main>
  )
}
