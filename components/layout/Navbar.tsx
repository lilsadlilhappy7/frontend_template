"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Search, ChevronDown, Bell, MessageSquare, 
  FolderOpen, Heart, Bookmark, Briefcase, 
  ClipboardList, FileText, CreditCard, BarChart2, 
  Settings, LogOut 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeSwitcher } from "../ui/theme-switcher";
import { LanguageSwitcher } from "../ui/language-switcher";
import { useParams } from "next/navigation";
import { categories } from "@/lib/categories";

export function Navbar() {
  const params = useParams();
  const lang = params?.lang || "en";

  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");

  // Set to false to view the logged out state (as default before auth is implemented)
  const isLoggedIn = false; 

  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
      <div className="mx-auto max-w-6xl  py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Logo + Language + Theme */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Logo */}
            <Link href={`/${lang}/`} className="flex items-center gap-2">
              <div className="text-2xl font-bold whitespace-nowrap tracking-tight">
                <span className="text-gray-900">PSA</span>
                <span className="text-[#00a0e9]">NPIC</span>
              </div>
            </Link>

            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>

          {/* Center: Search Bar with Category */}
          <div className="flex flex-1 items-center max-w-lg">
            <div className="flex w-full items-center border border-gray-300 rounded bg-white h-[42px] focus-within:ring-1 focus-within:ring-[#00a0e9] focus-within:border-[#00a0e9] transition-shadow shadow-sm">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 rounded-l-[3px] rounded-r-none border-r border-[#e0e0e0] bg-gray-50 text-gray-700 hover:bg-gray-100 h-full px-4 focus:ring-0 whitespace-nowrap text-[13px] font-medium min-w-[140px] justify-between"
                  >
                    <span className="truncate max-w-[110px]">{selectedCategory}</span>
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-80 max-h-[85vh] overflow-y-auto p-1 shadow-2xl rounded-lg border-gray-100 bg-white mt-1">
                  <DropdownMenuItem 
                    onClick={() => setSelectedCategory("All Categories")} 
                    className="flex items-center gap-3 px-3 py-2 cursor-pointer border-b border-gray-50 mb-1 outline-none hover:bg-gray-50"
                  >
                    <div className="flex w-6 justify-center">
                      <span className="text-gray-500 font-black tracking-tighter scale-100">≡</span>
                    </div>
                    <span className="text-[14px] font-bold text-gray-800">All Categories</span>
                  </DropdownMenuItem>

                  {categories.map((category) => (
                    <div key={category.slug}>
                      <DropdownMenuItem
                        onClick={() => setSelectedCategory(category.name)}
                        className="flex items-center gap-3 px-3 py-2 mt-1 hover:bg-gray-50 cursor-pointer outline-none"
                      >
                        <Image src={category.cateIcon} alt={category.name} width={24} height={24} className="object-contain" unoptimized={true} />
                        <span className="text-[13.5px] font-bold text-gray-800 tracking-tight">
                          {category.name}
                        </span>
                      </DropdownMenuItem>
                      
                      {category.subcategories?.map(sub => (
                        <DropdownMenuItem
                          key={sub.slug}
                          onClick={() => setSelectedCategory(sub.name)}
                          className="flex items-center gap-3 cursor-pointer py-1.5 px-3 ml-7 hover:bg-blue-50/50 rounded-md transition-all outline-none"
                        >
                          <Image src={sub.subcate} alt={sub.name} width={20} height={20} className="object-contain" unoptimized={true} />
                          <span className="text-[13px] text-gray-600">
                            {sub.name}
                          </span>
                        </DropdownMenuItem>
                      ))}
                      
                      <div className="my-1 border-t border-gray-50 mx-3" />
                    </div>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="relative flex-1 h-full flex items-center">
                <input
                  type="text"
                  placeholder="What are you looking for..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-full px-4 text-[13px] placeholder-gray-400 bg-transparent outline-none rounded-r-[3px] text-gray-800"
                />
                <button className="absolute right-3 text-gray-400 hover:text-[#00a0e9] transition-colors">
                  <Search className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Auth + Sell */}
          <div className="flex items-center gap-4 flex-shrink-0 ml-2">
            
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                {/* Notifications */}
                <button className="relative p-1.5 text-gray-500 hover:text-gray-700 transition-colors">
                  <Bell className="h-[22px] w-[22px]" />
                  <span className="absolute top-0 right-0 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#f04d4e] text-[10px] font-bold text-white border-2 border-white">
                    4
                  </span>
                </button>

                {/* Messages */}
                <button className="relative p-1.5 text-gray-500 hover:text-gray-700 transition-colors">
                  <MessageSquare className="h-[22px] w-[22px]" />
                </button>

                {/* User Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger className="outline-none ml-2">
                    <div className="relative h-9 w-9 rounded-full overflow-hidden border border-gray-200 cursor-pointer">
                      <img src="https://ui-avatars.com/api/?name=Thouch+Sayi&background=00a0e9&color=fff" alt="User Avatar" className="w-full h-full object-cover" />
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-[280px] p-0 shadow-xl rounded-md border border-gray-200 mt-2 bg-white">
                     
                     {/* User Header */}
                     <div className="flex items-center gap-3 p-4 border-b border-gray-100 bg-white rounded-t-md">
                       <div className="h-12 w-12 rounded-full overflow-hidden border border-gray-100 flex-shrink-0">
                         <img src="https://ui-avatars.com/api/?name=Thouch+Sayi&background=00a0e9&color=fff" alt="User" className="w-full h-full object-cover" />
                       </div>
                       <div className="flex flex-col">
                         <span className="text-[15px] font-medium text-[#00a0e9]">Thouch Sayi</span>
                         <span className="text-[13px] text-gray-500">@thouchsayi</span>
                       </div>
                     </div>
                     
                     <div className="py-2">
                       <DropdownMenuItem className="flex items-center gap-4 px-5 py-2.5 cursor-pointer text-gray-700 hover:bg-gray-50 outline-none">
                         <FolderOpen className="h-[18px] w-[18px] text-gray-500" strokeWidth={1.5} />
                         <span className="text-[14px] font-medium">My Ads</span>
                       </DropdownMenuItem>
                       <DropdownMenuItem className="flex items-center gap-4 px-5 py-2.5 cursor-pointer text-gray-700 hover:bg-gray-50 outline-none">
                         <Heart className="h-[18px] w-[18px] text-gray-500" strokeWidth={1.5} />
                         <span className="text-[14px] font-medium">Likes</span>
                       </DropdownMenuItem>
                       <DropdownMenuItem className="flex items-center gap-4 px-5 py-2.5 cursor-pointer text-gray-700 hover:bg-gray-50 outline-none">
                         <Bookmark className="h-[18px] w-[18px] text-gray-500" strokeWidth={1.5} />
                         <span className="text-[14px] font-medium">Saved</span>
                       </DropdownMenuItem>
                       
                       <div className="my-2 border-t border-gray-100" />
                       
                       <DropdownMenuItem className="flex items-center gap-4 px-5 py-2.5 cursor-pointer text-gray-700 hover:bg-gray-50 outline-none">
                         <Briefcase className="h-[18px] w-[18px] text-gray-500" strokeWidth={1.5} />
                         <span className="text-[14px] font-medium">Applied Jobs</span>
                       </DropdownMenuItem>
                       <DropdownMenuItem className="flex items-center gap-4 px-5 py-2.5 cursor-pointer text-gray-700 hover:bg-gray-50 outline-none">
                         <ClipboardList className="h-[18px] w-[18px] text-gray-500" strokeWidth={1.5} />
                         <span className="text-[14px] font-medium">Job Applications</span>
                       </DropdownMenuItem>
                       <DropdownMenuItem className="flex items-center gap-4 px-5 py-2.5 cursor-pointer text-gray-700 hover:bg-gray-50 outline-none">
                         <FileText className="h-[18px] w-[18px] text-gray-500" strokeWidth={1.5} />
                         <span className="text-[14px] font-medium">Resume (CV)</span>
                       </DropdownMenuItem>
                       
                       <div className="my-2 border-t border-gray-100" />
                       
                       <DropdownMenuItem className="flex items-center gap-4 px-5 py-2.5 cursor-pointer text-gray-700 hover:bg-gray-50 outline-none">
                         <CreditCard className="h-[18px] w-[18px] text-gray-500" strokeWidth={1.5} />
                         <span className="text-[14px] font-medium">Subscriptions</span>
                       </DropdownMenuItem>
                       
                       <div className="my-2 border-t border-gray-100" />
                       
                       <DropdownMenuItem className="flex items-center gap-4 px-5 py-2.5 cursor-pointer text-gray-700 hover:bg-gray-50 outline-none">
                         <BarChart2 className="h-[18px] w-[18px] text-gray-500" strokeWidth={1.5} />
                         <span className="text-[14px] font-medium">Insight</span>
                       </DropdownMenuItem>
                       
                       <div className="my-2 border-t border-gray-100" />
                       
                       <DropdownMenuItem className="flex items-center gap-4 px-5 py-2.5 cursor-pointer text-gray-700 hover:bg-gray-50 outline-none">
                         <Settings className="h-[18px] w-[18px] text-gray-500" strokeWidth={1.5} />
                         <span className="text-[14px] font-medium">Settings</span>
                       </DropdownMenuItem>
                       
                       <div className="my-2 border-t border-gray-100" />
                       
                       <DropdownMenuItem className="flex items-center gap-4 px-5 py-2.5 cursor-pointer text-gray-700 hover:bg-gray-50 outline-none">
                         <LogOut className="h-[18px] w-[18px] text-gray-500" strokeWidth={1.5} />
                         <span className="text-[14px] font-medium">Sign out</span>
                       </DropdownMenuItem>
                     </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="flex items-center">
                <Button
                  asChild
                  variant="ghost"
                  className="text-[#00a0e9] hover:text-[#0082be] hover:bg-blue-50 h-10 text-[14px] font-medium"
                >
                  <Link href={`/${lang}/login`}>Log in</Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="text-[#00a0e9] hover:text-[#0082be] hover:bg-blue-50 h-10 text-[14px] font-medium"
                >
                  <Link href={`/${lang}/register`}>Register</Link>
                </Button>
              </div>
            )}

            <Button
              asChild
              className="flex items-center bg-[#f68b1e] hover:bg-[#e07914] text-white h-[42px] px-4 ml-1 text-sm font-bold rounded shadow-sm transition-colors"
            >
              <Link href={`/${lang}/sell`}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <circle cx="12" cy="13" r="3" />
                </svg>
                Sell
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
