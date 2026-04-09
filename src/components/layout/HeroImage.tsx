'use client'

export default function HeroImage({ imageUrl }: { imageUrl: string }) {
  return (
    <div className="relative h-full w-full">
      <img src={imageUrl} className="w-full h-full object-cover" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

      <div className="absolute bottom-0 p-6 text-white">
        <h2 className="text-2xl font-bold">Adventure Calendar</h2>
        <p className="text-sm opacity-80">Plan your month beautifully</p>
      </div>
    </div>
  )
}