

import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useState } from "react";

const categories = [
  {
    name: "Cars and Vehicles",
    slug: "cars-and-vehicles",
    cateIcon: "/cateIcon/car-vehicles.png",
  },
  {
    name: "Phones & Tablets",
    slug: "phones-tablets",
    cateIcon: "/cateIcon/phones-tablets.png",
  },
  {
    name: "Computers & Accessories",
    slug: "computers-accessories",
    cateIcon: "/cateIcon/computers-accessories.png",
  },
  {
    name: "Electronics & Appliances",
    slug: "electronics-appliances",
    cateIcon: "/cateIcon/electronics-appliances.png",
  },
  {
    name: "House & Land",
    slug: "house-land",
    cateIcon: "/cateIcon/house-land.png",
  },
  {
    name: "Jobs",
    slug: "jobs",
    cateIcon: "/cateIcon/jobs.png",
  },
  {
    name: "Services",
    slug: "services",
    cateIcon: "/cateIcon/services.png",
  },
  {
    name: "Fashion & Beauty",
    slug: "fashion-beauty",
    cateIcon: "/cateIcon/fashion-beauty.png",
  },
  {
    name: "Furniture & Decor",
    slug: "furniture-decor",
    cateIcon: "/cateIcon/furniture-decor.png",
  },
  {
    name: "Books, Sports & Hobbies",
    slug: "books-sports-hobbies",
    cateIcon: "/cateIcon/books-sports-hobbies.png",
  },
  {
    name: "Pets",
    slug: "pets",
    cateIcon: "/cateIcon/pets.png",
  },
  {
    name: "Foods",
    slug: "foods",
    cateIcon: "/cateIcon/foods.png",
  },
];

export default function CategoryGrid() {
  const [mounted, setMounted] = useState(false)
    const params = useParams()
    // 1. Move the lang definition inside the component using it
    const lang = params?.lang || "en"
  return (
    <div className="w-full bg-white rounded-none p-6 md:p-">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/${lang}/category/${category.slug}`}
            className="flex flex-col items-center text-center group"
          >
            {/* cateIcon Container */}
            <div className="w-14 h-14=6 md:w-14 md:h-14 mb-2 flex items-center justify-center rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors duration-200">
              {category.cateIcon.startsWith('/') ? (
                <img
                  src={category.cateIcon}
                  alt={category.name}
                  className="w-full h-full object-cover " // ✅ Fill circle, no white space
                />
              ) : (
                <span className="text-base md:text-3xl">{category.cateIcon}</span>
              )}
            </div>

            {/* Category Name */}
            <span className="text-base text-gray-900 group-hover:text-blue-600 transition-colors  text-center min-h-[4rem] flex items-start">
              {category.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}