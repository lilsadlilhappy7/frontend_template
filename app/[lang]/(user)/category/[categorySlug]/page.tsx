'use client'

import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/lib/categories";
import AdBanner from "@/components/ads/AdBanner";
import {
  COMMON_CATEGORIES,
  SERVICES_CATEGORIES,
  JOBS_CATEGORIES,
  CARS_CATEGORIES,
} from "@/lib/categoryGroups";
import CommonCategoryLayout from "@/components/category-layouts/CommonCategoryLayout";
import ServicesCategoryLayout from "@/components/category-layouts/ServicesCategoryLayout";
import JobsCategoryLayout from "@/components/category-layouts/JobsCategoryLayout";
import CarsCategoryLayout from "@/components/category-layouts/CarsCategoryLayout";
import SubcategoryGrid from "@/components/category-layouts/SubcategoryGrid";
import { SUBCATEGORY_LAYOUT } from "@/lib/subcategoryLayoutConfig";
import SmallAdBanner from "@/components/ads/SmallAdBanner";
import HighLightAds from "@/components/ads/HighLightAds";
import NormalAd from "@/components/ads/NormalAd";
import AdsPhoto from "@/components/ads/AdsPhoto";
import React from "react";

export default function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [isSticky, setIsSticky] = useState(false);
  const filterBarRef = useRef<HTMLDivElement>(null);

  let Layout;

  if (COMMON_CATEGORIES.includes(categorySlug)) {
    Layout = CommonCategoryLayout;
  } else if (SERVICES_CATEGORIES.includes(categorySlug)) {
    Layout = ServicesCategoryLayout;
  } else if (JOBS_CATEGORIES.includes(categorySlug)) {
    Layout = JobsCategoryLayout;
  } else if (CARS_CATEGORIES.includes(categorySlug)) {
    Layout = CarsCategoryLayout;
  } else {
    Layout = CommonCategoryLayout;
  }

  useEffect(() => {
    const handleScroll = () => {
      if (!filterBarRef.current) return;
      const offsetTop =
        filterBarRef.current.getBoundingClientRect().top + window.scrollY;
      setIsSticky(window.scrollY > offsetTop - 16);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const category = categories.find((cat) => cat.slug === categorySlug);

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-8">Category not found</div>
    );
  }

  //  FIXED
  const cols = SUBCATEGORY_LAYOUT[category.slug] ?? 6;
const [mounted, setMounted] = useState(false)
    const params = useParams()
    // 1. Move the lang definition inside the component using it
    const lang = params?.lang || "en"
  return (
    <main className="min-h-screen flex flex-col bg-gray-100">
      <div className="py-2">
        <AdBanner
          imagePath="/ads/landforsale.jpg"
          altText="LandFORSALE"
          link="/"
        />
      </div>

      <div className="px-4 py-2">
        <div className="max-w-6xl mx-auto w-full px-8 pb-1">
          <nav className="flex items-center gap-2 text-lg">
            <Link
              href={`/${lang}`}
              className="flex items-center gap-1 text-[#00AAFF] text-lg hover:text-blue-400"
            >
              <i className="bi bi-house-door" />
              Home
            </Link>
            <span className="mx-1">/</span>
            <span className="text-lg text-gray-800">
              {category.name} <span className="text-base">in Cambodia</span>
            </span>
          </nav>
        </div>
      </div>
      <div className="max-w-6xl mx-auto w-full px-8 pb-1">
        <div className="mb-3">
          <div className="bg-white rounded-md border border-gray-200">
            <Layout category={category} />
            <div className="p-2">
              <SubcategoryGrid
                categorySlug={category.slug}
                subcategories={category.subcategories}
                cols={cols}
              />
            </div>
          </div>
        </div>
      </div>

      {/*  SMALL BANNER — SAME WIDTH AS CATEGORY CARD */}
      <div className="max-w-7xl mx-auto px-4 py-1 relative z-20">
        <SmallAdBanner
          imagePath="/ads/carforsale.gif"
          altText="Car For Sale Banner"
          link="/"
        />
      </div>
      <div className="px-6 py-8 md:px-12 md:py-1">
        <div className="max-w-6xl mx-auto w-full px-8 pb-1">
          <NormalAd />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-2 relative z-20">
        <SmallAdBanner
          imagePath="/ads/jobfinder.png"
          altText="Job Finder Banner"
          link="/"
        />
      </div>
      <div className="px-6 py-8 md:px-12 md:py-1">
        <div className="max-w-6xl mx-auto w-full px-8 pb-1">
          <NormalAd />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-2 relative z-20">
        <SmallAdBanner
          imagePath="/ads/findproduct.png"
          altText="Find Product Banner"
          link="/"
        />
      </div>
      <div className="px-6 py-8 md:px-12 md:py-4">
        <div className="max-w-6xl mx-auto w-full px-8 pb-1">
          <AdsPhoto />
        </div>
      </div>
      <div className="px-6 py-8 md:px-12 md:py-4">
        <div className="max-w-6xl mx-auto w-full px-8 pb-1">
          <HighLightAds />
        </div>
      </div>
      <div className="px-6 py-8 md:px-12 md:py-4">
        <div className="max-w-6xl mx-auto w-full px-8 pb-1">
          <AdsPhoto />
        </div>
      </div>
      <div className="px-6 py-8 md:px-12 md:py-4">
        <div className="max-w-6xl mx-auto w-full px-8 pb-1">
          <HighLightAds />
        </div>
      </div>
    </main>
  );
}
