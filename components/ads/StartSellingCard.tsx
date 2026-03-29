'use client'
import Link from "next/link"
import { useParams } from "next/navigation"
import { useState } from 'react';

export default function StartSellingCard() {
   const [mounted, setMounted] = useState(false)
      const params = useParams()
      // 1. Move the lang definition inside the component using it
      const lang = params?.lang || "en"
  return (
    <Link
      href={`/${lang}/ads/form`}
      className="bg-blue-600 text-white rounded-lg shadow-sm hover:shadow-md transition flex flex-col justify-center items-center text-center p-4 h-full"
    >
      <h3 className="text-lg font-semibold mb-4">
        Want to see your ads here?
      </h3>

      <p className="text-sm opacity-90 mb-28">
        Make some extra cash by selling 
        this in Psa-Npic. Go on,it's quick
        and easy.
      </p>

      <span className="bg-white text-blue-600 px-14 py-1 rounded font-medium">
        Start Selling
      </span>
    </Link>
  )
}
