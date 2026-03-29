import os
import glob
import shutil
from pathlib import Path

lost_dir = r"d:\psa-npic\frontend_template\.git\lost-found\other"
base_dir = r"d:\psa-npic\frontend_template"

deleted_paths = [
    "app/[lang]/(auth)/layout.tsx",
    "app/[lang]/(auth)/sell/page.tsx",
    "app/[lang]/(user)/ads/[id]/page.tsx",
    "app/[lang]/(user)/ads/page.tsx",
    "app/[lang]/(user)/ads/form/page.tsx",
    "app/[lang]/(user)/all-ads/page.tsx",
    "app/[lang]/(user)/category/[categorySlug]/[subcategorySlug]/page.tsx",
    "app/[lang]/(user)/category/[categorySlug]/page.tsx",
    "app/[lang]/(user)/layout.tsx",
    "app/[lang]/(user)/page.tsx",
    "app/[lang]/(user)/profile/page.tsx",
    "app/[lang]/(user)/profile/[id]/page.tsx",
    "app/[lang]/(user)/safety-tips/page.tsx",
    "components/ads/AdCard.tsx",
    "components/ads/AdMenu.tsx",
    "components/ads/LatestAdCard.tsx",
    "components/ads/TopAds.tsx",
    "components/ads/StartSellingCard.tsx",
    "components/auth/LoginForm.tsx",
    "components/home/CategoryGrid.tsx",
    "components/home/CategoryGridSmall.tsx",
    "components/home/BrowseByLocation.tsx",
    "components/auth/VisiterForm.tsx",
    "lib/Database.ts",
    "components/auth/RegisterForm.tsx",
    "components/layout/Footer.tsx",
    "components/layout/Navbar.tsx",
    "components/category-layouts/CarsCategoryLayout.tsx",
    "components/category-layouts/SubcategoryGrid.tsx",
    "components/category-layouts/JobsCategoryLayout.tsx",
    "components/category-layouts/ServicesCategoryLayout.tsx",
    "components/category-layouts/CommonCategoryLayout.tsx",
    "components/subcategory-layouts/SubcategoryContent.tsx",
    "components/ui/language-switcher.tsx",
    "components/ui/about-profile.tsx",
    "components/ui/FeedBackButton.tsx",
    "components/dashboard/app-sidebar.tsx",
    "app/layout.tsx",
    "next.config.ts"
]

def parse_blob(content, fpath):
    res_path = None
    for p in deleted_paths:
        name = os.path.basename(p).replace(".tsx", "").replace(".ts", "")
        if f"function {name}(" in content or f"class {name}" in content or f"const {name} =" in content:
            res_path = p
        
    # Manual overrides
    if "export default function ProfilePage" in content: res_path = "app/[lang]/(user)/profile/page.tsx"
    if "export default function UserLayout" in content: res_path = "app/[lang]/(user)/layout.tsx"
    if "export default function AuthLayout" in content: res_path = "app/[lang]/(auth)/layout.tsx"
    if "export default function AdDetailPage" in content: res_path = "app/[lang]/(user)/ads/[id]/page.tsx"
    if "export default function AdsPage" in content: res_path = "app/[lang]/(user)/ads/page.tsx"
    if "export default function CategoryPage" in content: res_path = "app/[lang]/(user)/category/[categorySlug]/page.tsx"
    if "export default function HomePage" in content: res_path = "app/[lang]/(user)/page.tsx"
    if "export default function SafetyTipsPage" in content: res_path = "app/[lang]/(user)/safety-tips/page.tsx"
    if "export const dummyData" in content or "export const categories" in content: res_path = "lib/Database.ts"
    if "export default function RootLayout" in content: res_path = "app/layout.tsx"
    if "export function AppSidebar" in content: res_path = "components/dashboard/app-sidebar.tsx"
    if "const nextConfig: NextConfig =" in content: res_path = "next.config.ts"
    if "function Navbar" in content: res_path = "components/layout/Navbar.tsx"
    if "export default function PostFormPage" in content: res_path = "app/[lang]/(user)/ads/form/page.tsx"
    
    return res_path

import json
res = {}
recovered = 0
for b in glob.glob(lost_dir + "\\*"):
    try:
        with open(b, 'r', encoding='utf-8') as f:
            c = f.read()
        target = parse_blob(c, b)
        if target:
            if target not in res:
                res[target] = []
            res[target].append(b)
    except:
        pass

for target, blobs in res.items():
    # If multiple copies of a blob exist (user saved multiple times before index snapshot), use the largest one or latest
    # Since they are blobs, let's just use the largest filesize as it's typically the most complete
    best_blob = max(blobs, key=os.path.getsize)
    full_path = os.path.join(base_dir, target).replace("/", os.sep)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    shutil.copy2(best_blob, full_path)
    print(f"Restored {target} from {os.path.basename(best_blob)}")
    recovered += 1

print(f"Total rescued: {recovered}")
