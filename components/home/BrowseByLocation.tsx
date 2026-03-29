// src/components/home/BrowseByLocation.tsx


import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useState } from "react";

const locations = [
  { name: "Phnom Penh", slug: "phnom-penh" },
  { name: "Preah Sihanouk", slug: "preah-sihanouk" },
  { name: "Kampong Cham", slug: "kampong-cham" },
  { name: "Siem Reap", slug: "siem-reap" },
  { name: "Battambang", slug: "battambang" },
  { name: "Kandal", slug: "kandal" },
  { name: "Banteay Meanchey", slug: "banteay-meanchey" },
  { name: "Kampong Chhnang", slug: "kampong-chhnang" },
  { name: "Kampong Speu", slug: "kampong-speu" },
  { name: "Kampong Thom", slug: "kampong-thom" },
  { name: "Kampot", slug: "kampot" },
  { name: "Kep", slug: "kep" },
  { name: "Koh Kong", slug: "koh-kong" },
  { name: "Kratie", slug: "kratie" },
  { name: "Mondulkiri", slug: "mondulkiri" },
  { name: "Oddar Meanchey", slug: "oddar-meanchey" },
  { name: "Pailin", slug: "pailin" },
  { name: "Preah Vihear", slug: "preah-vihear" },
  { name: "Prey Veng", slug: "prey-veng" },
  { name: "Pursat", slug: "pursat" },
  { name: "Ratanakiri", slug: "ratanakiri" },
  { name: "Stung Treng", slug: "stung-treng" },
  { name: "Svay Rieng", slug: "svay-rieng" },
  { name: "Takeo", slug: "takeo" },
  { name: "Tboung Khmum", slug: "tboung-khmum" },
];

export default function BrowseByLocation() {
   const [mounted, setMounted] = useState(false)
    const params = useParams()
    // 1. Move the lang definition inside the component using it
    const lang = params?.lang || "en"
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 ">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        Browse by Location
      </h2>

      {/* 5-column grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-3">
        {locations.map((location) => (
          <Link
            key={location.slug}
            href={`/${lang}/all-ads`}
            className="text-[#006BA6] hover:text-[#0095ca] text-sm "
          >
            {location.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
