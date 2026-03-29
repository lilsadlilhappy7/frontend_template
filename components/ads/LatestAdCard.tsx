
'use client'

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Ad } from "@/types/ad";
import AdMenu from "./AdMenu";
import { useParams } from "next/navigation";

export default function LatestAdCard({ ad }: { ad: Ad }) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false); // 🔶 Track saved state
const [mounted, setMounted] = useState(false)
    const params = useParams()
    // 1. Move the lang definition inside the component using it
    const lang = params?.lang || "en"
  return (
    <div className="relative bg-white rounded-lg shadow-sm hover:shadow-md transition">
      {/* CLICKABLE AREA */}
      <Link href={`/${lang}/ads/${ad.id}`} className="block">
        {/* IMAGE */}
        <div className="relative h-58 rounded-t-lg overflow-hidden">
          <Image src={ad.image} alt={ad.title} fill className="object-cover" />

          {/* IMAGE COUNT */}
          {ad.imageCount && (
            <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center gap-2">
              <i className="far fa-image"></i>
              <span>{ad.imageCount}</span>
            </span>
          )}

          {/* FREE DELIVERY */}
          {ad.freeDelivery && (
            <span className="absolute bottom-2 right-14 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center gap-2">
              <i className="fas fa-truck"></i>
              <span>Free Delivery</span>
            </span>
          )}
        </div>

        {/* CONTENT */}
        <div className="p-3">
          <p className="text-sm font-medium line-clamp-2">{ad.title}</p>

          <div className="mt-1">
            <span className="text-red-500 font-semibold">{ad.price}</span>

            {ad.oldPrice && (
              <span className="text-gray-400 text-sm line-through ml-2">
                {ad.oldPrice}
              </span>
            )}
          </div>

          <p className="text-xs text-gray-500 mt-1">{ad.location}</p>
        </div>
      </Link>

      {/* ❤️ HEART ICON (Redirect to Login) */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          router.push(`/${lang}/login`);
        }}
        className="absolute bottom-2 right-2 z-10 text-gray-400 hover:text-red-500 hover:scale-110 transition"
        aria-label="Login to save"
      >
        <i className="bi bi-heart text-xl"></i>
      </button>

      {/* 3-DOT MENU (OUTSIDE LINK) */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="absolute top-2 right-2 bg-white/30 rounded-full w-8 h-8 flex items-center justify-center z-10 hover:bg-gray-700 transition-colors"
        aria-label="More options"
      >
        <i className="bi bi-three-dots-vertical text-white text-sm"></i>
      </button>

      {open && <AdMenu onClose={() => setOpen(false)} />}
    </div>
  );
}
