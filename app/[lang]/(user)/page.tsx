"use client";

import CategoryGrid from "@/components/home/CategoryGrid";
import AdBanner from "@/components/ads/AdBanner";
import TopAds from "@/components/ads/TopAds"
import LatestAds from "@/components/ads/LatestAds";
import BrowseByLocation from "@/components/home/BrowseByLocation";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import { useParams } from "next/navigation";
import React, { useState } from "react";




export default function HomePage() {
  const [mounted, setMounted] = useState(false)
    const params = useParams()
    // 1. Move the lang definition inside the component using it
    const lang = params?.lang || "en"
  return (
    <main className="min-h-screen flex flex-col bg-gray-100">
      <div className="py-4">
        <AdBanner
          imagePath="/ads/flag-animation.gif"
          altText="Cambodia Flag Banner"
          link="/" // optional
        />
      </div>
      {/* Title and Category Section - All on grey background */}
      <div className="px-6 py-8 md:px-12 md:py-6">
        <div className="max-w-5xl mx-auto space-y-10">
          <h1 className="text-xl font-bold text-gray-800">
            Welcome to PSA-NPIC.com, the biggest online market in Cambodia.
          </h1>

          <CategoryGrid />
          <TopAds/>
          <LatestAds />
          {/* 👇 Slim, Long "View All" Button */}
          <div className="flex justify-center mt-6">
            <Link
              href={`/${lang}/all-ads`}
              className="w-full max-w-4xl px-6 py-1.5 bg-[#00a7e1] hover:bg-[#0095ca] text-white font-medium text-center rounded transition-colors"
            >
              View All
            </Link>
          </div>
          <div className="mt-10 mb-10">
            <BrowseByLocation />
          </div>
        </div>
      </div>
      {/* <FeedbackButton /> */}
    </main>
  );
}
