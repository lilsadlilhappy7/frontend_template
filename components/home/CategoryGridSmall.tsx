'use client'

import Link from "next/link";
import { categories } from "@/lib/categories";
import { useParams } from "next/navigation";
import React, { useState } from "react";

export default function CategoryGridSmall() {
   const [mounted, setMounted] = useState(false)
    const params = useParams()
    // 1. Move the lang definition inside the component using it
    const lang = params?.lang || "en"
  return (
    <div className="bg-white rounded-lg p-1">
      <div className="grid grid-cols-6 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/${lang}/category/${cat.slug}`}
            className="flex flex-col items-center text-center group"
          >
            <div className="w-15 h-15 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition">
              <img
                src={cat.cateIcon}
                alt={cat.name}
                className="w-full h object-contain"
              />
            </div>
          
            <span className="text-xs mt-1 text-gray-800">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
