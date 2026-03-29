import { ads } from "@/data/ads"
import AdCard from "./AdCard"

export default function TopAds() {
  return (
    <section className="bg-sky-200 rounded-none p-5">
      <h2 className="text-lg font-semibold mb-4 text-black-700">
        Top Ads
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {ads.map((ad) => (
          <AdCard key={ad.id} ad={ad} />
        ))}
      </div>
    </section>
  )
}
