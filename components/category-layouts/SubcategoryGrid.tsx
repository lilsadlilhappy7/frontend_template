// "use client"

// import Image from "next/image"
// import Link from "next/link"
// import { Subcategory } from "@/types/category"

// type Props = {
//   categorySlug: string
//   subcategories: Subcategory[]
//   cols: number
// }

// export default function SubcategoryGrid({
//   categorySlug,
//   subcategories,
//   cols,
// }: Props) {
//   return (
//     <div
//       className="grid gap-4"
//       style={{
//         gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
//       }}
//     >
//       {subcategories.map((sub) => (
//         <Link
//           key={sub.slug}
//           href={`/category/${categorySlug}/${sub.slug}`}
//           className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50"
//         >
//           <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
//             <Image src={sub.subcate} alt={sub.name} width={40} height={40} />
//           </div>

//           <span className="text-sm text-center">{sub.name}</span>
//         </Link>
//       ))}
//     </div>
//   )
// }

//src/app/components/subcategory-layouts/SubcategoryGrid.tsx

// "use client";

// import Link from "next/link";
// import { Subcategory } from "@/types/category";

// type Props = {
//   categorySlug: string;
//   subcategories: Subcategory[];
//   cols: number;
// };

// export default function SubcategoryGrid({
//   categorySlug,
//   subcategories,
//   cols,
// }: Props) {
//   return (
//     <div
//       className="grid py-2"
//       style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
//     >
//       {subcategories.map((sub) => {
//         return (
//           <Link
//             key={sub.slug}
//             href={`/category/${categorySlug}/${sub.slug}`}
//             className="flex flex-col items-center gap-4"
//           >
//             <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
//               <img src={sub.subcate} alt={sub.name} 
//               className="w-full h-full object-contain transform group-hover:scale-105 transition-transform" 
//               />
//             </div>

//             <span className="text-sm text-center">{sub.name}</span>
//           </Link>
//         );
//       })}
//     </div>
//   );
// }


// "use client";

// import Link from "next/link";
// import { Subcategory } from "@/types/category";

// type Props = {
//   categorySlug: string;
//   subcategories: Subcategory[];
//   cols: number;
// };

// export default function SubcategoryGrid({
//   categorySlug,
//   subcategories,
//   cols,
// }: Props) {
//   return (
//     <div className="bg-white border border-gray-200 rounded-lg p-6">
//       <div
//         className="grid gap-6"
//         style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
//       >
//         {subcategories.map((sub) => (
//           <Link
//             key={sub.slug}
//             href={`/category/${categorySlug}/${sub.slug}`}
//             className="flex flex-col items-center text-center group"
//           >
//             <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center transition group-hover:bg-blue-200">
//               <img
//                 src={sub.subcate}
//                 alt={sub.name}
//                 className="w-full h-full object-contain"
//               />
//             </div>

//             <span className="text-xs mt-2 text-gray-800">
//               {sub.name}
//             </span>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }

// "use client";

// import Link from "next/link";
// import { Subcategory } from "@/types/category";

// type Props = {
//   categorySlug: string;
//   subcategories: Subcategory[];
//   cols: number;
// };

// export default function SubcategoryGrid({
//   categorySlug,
//   subcategories,
//   cols,
// }: Props) {
//   const ROWS = 2;
//   const ITEMS_PER_PAGE = cols * ROWS;
//   const isScrollable = cols >= 12;

//   // split into pages
//   const pages: Subcategory[][] = [];
//   for (let i = 0; i < subcategories.length; i += ITEMS_PER_PAGE) {
//     pages.push(subcategories.slice(i, i + ITEMS_PER_PAGE));
//   }

//   return (
//     <div className="bg-white border border-gray-200 rounded-lg p-2">
//       {isScrollable ? (
//         <div className="flex gap-8 overflow-x-auto scrollbar-hide scroll-smooth">
//           {pages.map((page, pageIndex) => (
//             <div
//               key={pageIndex}
//               className="grid gap-x-6 gap-y-6 shrink-0"
//               style={{
//                 gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
//                 gridTemplateRows: `repeat(${ROWS}, auto)`,
//               }}
//             >
//               {page.map((sub) => (
//                 <Link
//                   key={sub.slug}
//                   href={`/category/${categorySlug}/${sub.slug}`}
//                   className="flex flex-col items-center text-center group min-w-[80px]"
//                 >
//                   <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center transition group-hover:bg-blue-200">
//                     <img
//                       src={sub.subcate}
//                       alt={sub.name}
//                       className="w-full h-full object-contain"
//                     />
//                   </div>

//                   <span className="text-xs mt-2 text-gray-800 whitespace-nowrap">
//                     {sub.name}
//                   </span>
//                 </Link>
//               ))}
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div
//           className="grid gap-4"
//           style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
//         >
//           {subcategories.map((sub) => (
//             <Link
//               key={sub.slug}
//               href={`/category/${categorySlug}/${sub.slug}`}
//               className="flex flex-col items-center text-center"
//             >
//               <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
//                 <img
//                   src={sub.subcate}
//                   alt={sub.name}
//                   className="w-full h-full object-contain"
//                 />
//               </div>
//               <span className="text-xs mt-2">{sub.name}</span>
//             </Link>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }


import Link from "next/link";
import { Subcategory } from "@/types/category";
import { useParams } from "next/navigation";
import React, { useState } from "react";

type Props = {
  categorySlug: string;
  subcategories: Subcategory[];
  cols: number;
};

export default function SubcategoryGrid({
  categorySlug,
  subcategories,
  cols,
}: Props) {
  const ROWS = 2;
  const ITEMS_PER_PAGE = cols * ROWS;
  const isScrollable = cols >= 12;

  // split into pages
  const pages: Subcategory[][] = [];
  for (let i = 0; i < subcategories.length; i += ITEMS_PER_PAGE) {
    pages.push(subcategories.slice(i, i + ITEMS_PER_PAGE));
  }
const [mounted, setMounted] = useState(false)
    const params = useParams()
    // 1. Move the lang definition inside the component using it
    const lang = params?.lang || "en"
  return (
    <div className="bg-white rounded-none p-1">
      {isScrollable ? (
        <div className="flex gap-8 overflow-x-auto scrollbar-hide scroll-smooth">
          {pages.map((page, pageIndex) => (
            <div
              key={pageIndex}
              className="grid gap-4 shrink-0"
              style={{
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              }}
            >
              {page.map((sub) => (
                <Link
                  key={sub.slug}
                  href={`/${lang}/category/${categorySlug}/${sub.slug}`}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-15 h-15 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition">
                    <img
                      src={sub.subcate}
                      alt={sub.name}
                      className="w-full h object-contain"
                    />
                  </div>
                
                  <span className="text-xs mt-1 text-gray-800">
                    {sub.name}
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {subcategories.map((sub) => (
            <Link
              key={sub.slug}
              href={`/${lang}/category/${categorySlug}/${sub.slug}`}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition">
                <img
                  src={sub.subcate}
                  alt={sub.name}
                  className="w-full h object-contain"
                />
              </div>
            
              <span className="text-xs mt-1 text-gray-800">
                {sub.name}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}