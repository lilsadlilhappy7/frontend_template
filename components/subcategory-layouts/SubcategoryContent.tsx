// "use client";

// import { useSearchParams } from "next/navigation";
// import OptionGrid from "./OptionGrid";

// type Props = {
//   categorySlug: string;
//   subcategorySlug: string;
//   subcategory: any;
// };

// export default function SubcategoryContent({
//   categorySlug,
//   subcategorySlug,
//   subcategory,
// }: Props) {
//   const searchParams = useSearchParams();
//   const brand = searchParams.get("brand");
//   const type = searchParams.get("type");

//   const isFiltered = !!brand || !!type;

//   /* ---------------- DEFAULT LAYOUT ---------------- */
//   if (!isFiltered) {
//     return (
//       <>
//         {subcategory.brands && (
//           <OptionGrid
//             options={subcategory.brands.map((b: any) => ({
//               name: b.name,
//               slug: b.slug,
//               icon: b.image,
//             }))}
//             baseHref={`/category/${categorySlug}/${subcategorySlug}`}
//             paramKey="brand"
//           />
//         )}

//         {subcategory.Types && (
//           <OptionGrid
//             options={subcategory.Types.map((t: any) => ({
//               name: t.name,
//               slug: t.slug,
//               icon: t.image,
//             }))}
//             baseHref={`/category/${categorySlug}/${subcategorySlug}`}
//             paramKey="type"
//           />
//         )}
//       </>
//     );
//   }

//   /* ---------------- FILTERED LAYOUT ---------------- */
//   return (
//     <div className="bg-white border p-4">
//       <h2 className="text-lg font-semibold capitalize">
//         {(brand || type)?.replace("-", " ")} {subcategory.name} in Cambodia
//       </h2>

//       {/* ADS GRID (replace later with real ads) */}
//       <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
//         {[...Array(8)].map((_, i) => (
//           <div
//             key={i}
//             className="h-40 bg-gray-100 rounded-md animate-pulse"
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useSearchParams } from "next/navigation";
// import OptionGrid from "./OptionGrid";

// type Props = {
//   categorySlug: string;
//   subcategorySlug: string;
//   subcategory: any;
// };

// export default function SubcategoryContent({
//   categorySlug,
//   subcategorySlug,
//   subcategory,
// }: Props) {
//   const searchParams = useSearchParams();
//   const brand = searchParams.get("brand");
//   const type = searchParams.get("type");
//   const model = searchParams.get("model");

//   const baseHref = `/category/${categorySlug}/${subcategorySlug}`;

//   // Helper function to build query strings
//   const buildQuery = (params: Record<string, string | null>) => {
//     const query = new URLSearchParams();
//     Object.entries(params).forEach(([key, value]) => {
//       if (value) query.set(key, value);
//     });
//     return query.toString();
//   };

//   // Determine what options the subcategory has
//   const hasBrands = subcategory.brands && subcategory.brands.length > 0;
//   const hasTypes = subcategory.Types && subcategory.Types.length > 0;
//   const hasModels = subcategory.Model && subcategory.Model.length > 0;

//   /* ---------------- STAGE 0: DEFAULT VIEW ---------------- */
//   if (!brand && !type && !model) {
//     // Determine what to show initially based on what's available
//     const defaultView = [];

//     if (hasBrands) {
//       defaultView.push(
//         <OptionGrid
//           key="brands"
//           options={subcategory.brands}
//           baseHref={baseHref}
//           paramKey="brand"
//         />
//       );
//     }

//     if (hasTypes) {
//       defaultView.push(
//         <OptionGrid
//           key="types"
//           options={subcategory.Types}
//           baseHref={baseHref}
//           paramKey="type"
//         />
//       );
//     }

//     // If no brands or types but has models, show models directly
//     if (!hasBrands && !hasTypes && hasModels) {
//       defaultView.push(
//         <OptionGrid
//           key="models"
//           options={subcategory.Model}
//           baseHref={baseHref}
//           paramKey="model"
//         />
//       );
//     }

//     return <>{defaultView}</>;
//   }

//   /* ---------------- BRAND FIRST (Brand → Type/Model) ---------------- */
//   if (brand && !type && !model) {
//     const afterBrandView = [];
//     const currentQuery = `brand=${brand}`;
    
//     // Show Types if available
//     if (hasTypes) {
//       afterBrandView.push(
//         <OptionGrid
//           key="types-after-brand"
//           options={subcategory.Types}
//           baseHref={`${baseHref}?${currentQuery}`}
//           paramKey="type"
//         />
//       );
//     }
    
//     // Show Models if available (only if no types OR we want both)
//     if (hasModels && !hasTypes) {
//       // If no types, show models after brand
//       afterBrandView.push(
//         <OptionGrid
//           key="models-after-brand"
//           options={subcategory.Model}
//           baseHref={`${baseHref}?${currentQuery}`}
//           paramKey="model"
//         />
//       );
//     }

//     return <>{afterBrandView}</>;
//   }

//   /* ---------------- TYPE FIRST (Type → Brand/Model) ---------------- */
//   if (type && !brand && !model) {
//     const afterTypeView = [];
//     const currentQuery = `type=${type}`;
    
//     // Show Brands if available
//     if (hasBrands) {
//       afterTypeView.push(
//         <OptionGrid
//           key="brands-after-type"
//           options={subcategory.brands}
//           baseHref={`${baseHref}?${currentQuery}`}
//           paramKey="brand"
//         />
//       );
//     }
    
//     // Show Models if no brands
//     if (hasModels && !hasBrands) {
//       afterTypeView.push(
//         <OptionGrid
//           key="models-after-type"
//           options={subcategory.Model}
//           baseHref={`${baseHref}?${currentQuery}`}
//           paramKey="model"
//         />
//       );
//     }

//     return <>{afterTypeView}</>;
//   }

//   /* ---------------- BRAND + TYPE → MODEL ---------------- */
//   if (brand && type && !model) {
//     if (hasModels) {
//       return (
//         <OptionGrid
//           options={subcategory.Model}
//           baseHref={`${baseHref}?${buildQuery({ brand, type })}`}
//           paramKey="model"
//         />
//       );
//     }
//     // If no models, fall through to final view
//   }

//   /* ---------------- MODEL VIEW (after any combination) ---------------- */
//   if (model) {
//     // Show ads when model is selected
//     return (
//       <div className="bg-white border p-4">
//         <h2 className="text-lg font-semibold capitalize">
//           {brand ? `${brand} ` : ""}
//           {model ? `${model} ` : ""}
//           {type ? `${type} ` : ""}
//           in Cambodia
//         </h2>

//         {/* Ads placeholder */}
//         <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
//           {[...Array(8)].map((_, i) => (
//             <div
//               key={i}
//               className="h-40 bg-gray-100 animate-pulse"
//             />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   /* ---------------- FALLBACK: SHOW ADS FOR ANY FILTER COMBINATION ---------------- */
//   return (
//     <div className="bg-white border p-4">
//       <h2 className="text-lg font-semibold capitalize">
//         {brand ? `${brand} ` : ""}
//         {type ? `${type} ` : ""}
//         in Cambodia
//       </h2>

//       <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
//         {[...Array(8)].map((_, i) => (
//           <div
//             key={i}
//             className="h-40 bg-gray-100 animate-pulse"
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useSearchParams } from "next/navigation";
// import OptionGrid from "./OptionGrid";

// type Props = {
//   categorySlug: string;
//   subcategorySlug: string;
//   subcategory: any;
// };

// export default function SubcategoryContent({
//   categorySlug,
//   subcategorySlug,
//   subcategory,
// }: Props) {
//   const searchParams = useSearchParams();

//   const brand = searchParams.get("brand");
//   const type = searchParams.get("type");
//   const model = searchParams.get("model");

//   const baseHref = `/category/${categorySlug}/${subcategorySlug}`;

//   /* ---------------- STAGE 0: DEFAULT ---------------- */
//   // Show Brand + Type
//   if (!brand && !type) {
//     return (
//       <>
//         <OptionGrid
//           options={subcategory.brands || []}
//           baseHref={baseHref}
//           paramKey="brand"
//         />

//         <OptionGrid
//           options={subcategory.Types || []}
//           baseHref={baseHref}
//           paramKey="type"
//         />
//       </>
//     );
//   }

//   /* ---------------- BRAND FIRST ---------------- */
//   // Brand → Type + Model
//   if (brand && !type) {
//     return (
//       <>
//         <OptionGrid
//           options={subcategory.Types || []}
//           baseHref={`${baseHref}?brand=${brand}`}
//           paramKey="type"
//         />

//         <OptionGrid
//           options={subcategory.Model || []}
//           baseHref={`${baseHref}?brand=${brand}`}
//           paramKey="model"
//         />
//       </>
//     );
//   }

//   /* ---------------- TYPE FIRST ---------------- */
//   // Type → Brand
//   if (type && !brand) {
//     return (
//       <OptionGrid
//         options={subcategory.brands || []}
//         baseHref={`${baseHref}?type=${type}`}
//         paramKey="brand"
//       />
//     );
//   }

//   /* ---------------- BRAND + TYPE ---------------- */
//   // Brand + Type → Model
//   if (brand && type && !model) {
//     return (
//       <OptionGrid
//         options={subcategory.Model || []}
//         baseHref={`${baseHref}?brand=${brand}&type=${type}`}
//         paramKey="model"
//       />
//     );
//   }

//   /* ---------------- FINAL: MODEL ---------------- */
//   return (
//     <div className="bg-white border rounded-lg p-4">
//       <h2 className="text-lg font-semibold capitalize">
//         {brand} {model} {type} in Cambodia
//       </h2>

//       {/* Ads placeholder */}
//       <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
//         {[...Array(8)].map((_, i) => (
//           <div
//             key={i}
//             className="h-40 bg-gray-100 rounded-md animate-pulse"
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useSearchParams } from "next/navigation";
// import OptionGrid from "./OptionGrid";

// type Props = {
//   categorySlug: string;
//   subcategorySlug: string;
//   subcategory: any;
// };

// export default function SubcategoryContent({
//   categorySlug,
//   subcategorySlug,
//   subcategory,
// }: Props) {
//   const searchParams = useSearchParams();
  
//   const brand = searchParams.get("brand");
//   const type = searchParams.get("type");
//   const model = searchParams.get("model");

//   const baseHref = `/category/${categorySlug}/${subcategorySlug}`;

//   console.log("Current selection:", { brand, type, model });

//   /* ---------- CASE 1: MODEL SELECTED (FINAL) ---------- */
//   if (model) {
//     return (
//       <div className="bg-white border p-4">
//         <h2 className="text-lg font-semibold capitalize">
//           {brand ? `${brand} ` : ""}
//           {model ? `${model} ` : ""}
//           {type ? `${type} ` : ""}
//           in Cambodia
//         </h2>
//         <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
//           {[...Array(8)].map((_, i) => (
//             <div key={i} className="h-40 bg-gray-100 animate-pulse" />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   /* ---------- OPTION A: CLICKED BRAND FIRST ---------- */
//   if (brand && !type && !model) {
//     return (
//       <>
//         {/* Types Grid */}
//         <div className="mb-4">
//           <OptionGrid
//             options={subcategory.Types || []}
//             baseHref={`${baseHref}?brand=${brand}`}
//             paramKey="type"
//           />
//         </div>

//         {/* Models Grid - Show BOTH Types and Models */}
//         <div>
//           <OptionGrid
//             options={subcategory.Model || []}
//             baseHref={`${baseHref}?brand=${brand}`}
//             paramKey="model"
//           />
//         </div>
//       </>
//     );
//   }

//   /* ---------- OPTION A CONTINUED: BRAND + TYPE (after clicking type) ---------- */
//   if (brand && type && !model) {
//     // Show Models only
//     return (
//       <div>
        
//         <OptionGrid
//           options={subcategory.Model || []}
//           baseHref={`${baseHref}?brand=${brand}&type=${type}`}
//           paramKey="model"
//         />
//       </div>
//     );
//   }

//   /* ---------- OPTION B: CLICKED TYPE FIRST ---------- */
//   if (type && !brand && !model) {
//     // Show Brands only (NOT models)
//     return (
//       <div>
        
//         <OptionGrid
//           options={subcategory.brands || []}
//           baseHref={`${baseHref}?type=${type}`}
//           paramKey="brand"
//         />
//       </div>
//     );
//   }

//   /* ---------- OPTION B CONTINUED: TYPE + BRAND (after clicking brand) ---------- */
//   // Actually, this is the same as brand+type case above
//   // So when user clicks: Type -> Brand, it will show Models

//   /* ---------- DEFAULT: SHOW BRANDS + TYPES ---------- */
//   if (!brand && !type && !model) {
//     return (
//       <>
//         {/* Brands Grid */}
//         {subcategory.brands && subcategory.brands.length > 0 && (
//           <div className="mb-4">
            
//             <OptionGrid
//               options={subcategory.brands}
//               baseHref={baseHref}
//               paramKey="brand"
//             />
//           </div>
//         )}

//         {/* Types Grid */}
//         {subcategory.Types && subcategory.Types.length > 0 && (
//           <div>
//             <OptionGrid
//               options={subcategory.Types}
//               baseHref={baseHref}
//               paramKey="type"
//             />
//           </div>
//         )}
//       </>
//     );
//   }

//   /* ---------- FALLBACK ---------- */
//   return (
//     <div className="p-4 bg-red-50">
//       <p className="text-red-600">Error in navigation logic</p>
//     </div>
//   );
// }


import { useSearchParams } from "next/navigation";
import OptionGrid from "./OptionGrid";
import { useParams } from "next/navigation";

type Props = {
  categorySlug: string;
  subcategorySlug: string;
  subcategory: any;
};

export default function SubcategoryContent({
  categorySlug,
  subcategorySlug,
  subcategory,
}: Props) {
  const searchParams = useSearchParams();
const params = useParams<{ lang: string }>(); // ✅ define params
const lang = params?.lang || "en";
  const brand = searchParams.get("brand");
  const type = searchParams.get("type");
  const model = searchParams.get("model");

  const baseHref = `/${lang}/category/${categorySlug}/${subcategorySlug}`;

  /* =====================================================
     1️⃣ FINAL STATE — MODEL SELECTED
  ===================================================== */
  if (model) {
    return (
      <div className="bg-white  p-1">
        <h2 className="text-lg font-semibold capitalize">
          {[brand, type, model].filter(Boolean).join(" ")} in Cambodia
        </h2>

        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-40 bg-gray-100 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  /* =====================================================
     2️⃣ BRAND + TYPE → SHOW MODELS ONLY
  ===================================================== */
  if (brand && type) {
    return (
      <OptionGrid
        options={subcategory.Model || []}
        baseHref={`${baseHref}?brand=${brand}&type=${type}`}
        paramKey="model"
      />
    );
  }

  /* =====================================================
     3️⃣ BRAND ONLY → SHOW TYPES (PRIMARY), MODELS (SECONDARY)
  ===================================================== */
  if (brand && !type) {
    return (
      <>
        {subcategory.Types?.length > 0 && (
          <div className="mb-6">
            <OptionGrid
              options={subcategory.Types}
              baseHref={`${baseHref}?brand=${brand}`}
              paramKey="type"
            />
          </div>
        )}

        {subcategory.Model?.length > 0 && (
          <OptionGrid
            options={subcategory.Model}
            baseHref={`${baseHref}?brand=${brand}`}
            paramKey="model"
          />
        )}
      </>
    );
  }

  /* =====================================================
     4️⃣ TYPE ONLY → SHOW BRANDS ONLY
  ===================================================== */
  if (type && !brand) {
    return (
      <OptionGrid
        options={subcategory.brands || []}
        baseHref={`${baseHref}?type=${type}`}
        paramKey="brand"
      />
    );
  }

  /* =====================================================
     5️⃣ DEFAULT → SHOW BRANDS + TYPES
  ===================================================== */
  return (
    <>
      {subcategory.brands?.length > 0 && (
        <div className="mb-">
          <OptionGrid
            options={subcategory.brands}
            baseHref={baseHref}
            paramKey="brand"
          />
        </div>
      )}

      {subcategory.Types?.length > 0 && (
        <OptionGrid
          options={subcategory.Types}
          baseHref={baseHref}
          paramKey="type"
        />
      )}
    </>
  );
}
