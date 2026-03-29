'use client'

import Image from 'next/image';
import Link from "next/link";
import { useState } from "react";
import { Ad } from "@/types/ad";
import AdMenu from "./AdMenu";
import { useParams } from 'next/navigation';
import React from 'react';

export default function AdCard({ ad }: { ad: Ad }) {
  const [open, setOpen] = useState(false);
const [mounted, setMounted] = useState(false)
    const params = useParams()
    // 1. Move the lang definition inside the component using it
    const lang = params?.lang || "en"
  return (
    <div className="relative min-w-[220px] bg-white border rounded-lg hover:shadow-md transition">

      {/* CLICKABLE AREA */}
      <Link href={`/${lang}/ads/${ad.id.toString()}`} className="block">
        {/* IMAGE CONTAINER */}
        <div className="relative h-40 rounded-t-lg overflow-hidden">

          {/* Ad Image */}
          <Image
            src={ad.image}
            alt={ad.title}
            fill
            className="object-cover"
            loading="lazy"
          />

          {/* IMAGE COUNT BADGE */}
          {ad.imageCount && (
            <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
              <i className="far fa-image"></i>
              <span>{ad.imageCount}</span>
            </span>
          )}

          {/* FREE DELIVERY BADGE */}
          {ad.freeDelivery && (
            <span className="absolute bottom-2 right-16 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
              <i className="fas fa-truck"></i>
              <span>Free Delivery</span>
            </span>
          )}

        </div>

        {/* AD CONTENT */}
        <div className="p-3">
          <p className="text-sm font-medium line-clamp-2">{ad.title}</p>
          <p className="text-red-500 font-semibold mt-1">{ad.price}</p>
          <p className="text-xs text-gray-500 mt-1">{ad.location}</p>
        </div>
      </Link>

      {/* 3-DOT MENU */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // prevent Link click
          setOpen(!open);
        }}
        className="absolute top-2 right-2 bg-white/90 rounded-full px-2 z-10"
      >
        ⋮
      </button>

      {open && <AdMenu onClose={() => setOpen(false)} />}
    </div>
  )
}
