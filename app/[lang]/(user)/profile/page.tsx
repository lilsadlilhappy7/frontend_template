"use client"

import React, { useState } from "react"
import { 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Star,
  User,
  LayoutGrid,
  Heart,
  Bookmark,
  Bell,
  Search,
  ChevronRight,
  MoreVertical,
  Plus
} from "lucide-react"
import Image from "next/image"

// --- Mock Data ---
const MOCK_USER = {
  name: "Dararith",
  username: "@dararith",
  avatar: "/logo/pf.png",
  cover: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070&auto=format&fit=crop",
  joinDate: "03-Mar-2024",
  phone: "012345678",
  email: "dararith@example.com",
  location: "Phnom Penh",
  storeStatus: "Verified",
  followers: 12,
  following: 5
}

// --- Tabs ---
const TABS = [
  { id: "manage_ads", label: "Manage Ads", icon: LayoutGrid },
  { id: "about", label: "About", icon: User },
  { id: "jobs", label: "Jobs", icon: ShieldCheck },
  { id: "saved", label: "Saved", icon: Bookmark },
  { id: "likes", label: "Likes", icon: Heart },
  { id: "subscriptions", label: "Subscriptions", icon: Bell },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("manage_ads")
  const [subTab, setSubTab] = useState("active") // for manage_ads (active, expired) and jobs (applications, applied)

  return (
    <div className="min-h-screen bg-[#f2f4f5] pb-12">
      {/* 1. Header Cover & Info */}
      <div className="bg-white">
        <div className="w-full h-[300px] relative">
          <Image 
            src={MOCK_USER.cover} 
            alt="Cover" 
            fill 
            className="object-cover"
            unoptimized={true}
          />
        </div>
        
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 relative pb-6">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-end -mt-16 md:-mt-20">
            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white overflow-hidden bg-white shadow-md relative z-10">
                <Image 
                  src={MOCK_USER.avatar} 
                  alt={MOCK_USER.name} 
                  fill
                  className="object-cover"
                  unoptimized={true}
                />
              </div>
              <div className="absolute bottom-2 right-2 bg-green-500 w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-white z-20" title="Online" />
            </div>

            {/* User Details */}
            <div className="flex-1 w-full space-y-3 pt-2 md:pt-0">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
                    {MOCK_USER.name}
                    <ShieldCheck className="w-6 h-6 text-blue-500" />
                  </h1>
                  <p className="text-gray-500 text-sm mt-1">
                    Joined {MOCK_USER.joinDate}
                  </p>
                </div>
                
                <div className="flex gap-3">
                  <button className="px-6 py-2 bg-[#00a0e9] text-white font-medium rounded-md hover:bg-[#008bc9] transition-colors">
                    Edit Profile
                  </button>
                  <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 text-gray-600 transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Stats & Quick Info */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600 mt-2 pb-2">
                <div className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{MOCK_USER.phone}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{MOCK_USER.location}</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium">
                  <span className="text-gray-900">{MOCK_USER.followers}</span> Followers
                </div>
                <div className="flex items-center gap-1.5 font-medium">
                  <span className="text-gray-900">{MOCK_USER.following}</span> Following
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="bg-white border-t border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <div className="flex overflow-x-auto no-scrollbar">
            {TABS.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    // Reset sub-tab based on main tab selection
                    if (tab.id === 'manage_ads') setSubTab('active')
                    if (tab.id === 'jobs') setSubTab('applications')
                  }}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 font-medium text-sm whitespace-nowrap transition-colors outline-none
                    ${isActive 
                      ? "border-[#00a0e9] text-[#00a0e9]" 
                      : "border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-[#00a0e9]" : "text-gray-400"}`} />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 3. Main Content Area */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 mt-6">
        
        {/* --- MANAGE ADS TAB --- */}
        {activeTab === "manage_ads" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Sub-tabs for Manage Ads */}
            <div className="flex items-center border-b border-gray-100 px-2 py-2">
              <button 
                onClick={() => setSubTab("active")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${subTab === "active" ? "bg-blue-50 text-[#00a0e9]" : "text-gray-600 hover:bg-gray-50"}`}
              >
                Active Ads (0)
              </button>
              <button 
                onClick={() => setSubTab("expired")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${subTab === "expired" ? "bg-blue-50 text-[#00a0e9]" : "text-gray-600 hover:bg-gray-50"}`}
              >
                Expired Ads (0)
              </button>
            </div>
            
            {/* Empty State */}
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <LayoutGrid className="w-10 h-10 text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">No {subTab === "active" ? "active" : "expired"} ads found</h3>
              <p className="text-gray-500 text-sm max-w-sm mb-6">
                You don't have any {subTab} advertisements at the moment. Start selling to see your items here.
              </p>
              <button className="flex items-center gap-2 bg-[#f68b1e] text-white px-6 py-2.5 rounded-md font-medium hover:bg-[#e07a1b] transition-colors">
                <Plus className="w-5 h-5" />
                Post an Ad
              </button>
            </div>
          </div>
        )}

        {/* --- ABOUT TAB --- */}
        {activeTab === "about" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Store Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
              <div>
                <span className="block text-sm text-gray-500 mb-1">Phone Number</span>
                <span className="text-gray-900 font-medium flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  {MOCK_USER.phone}
                </span>
              </div>
              <div>
                <span className="block text-sm text-gray-500 mb-1">Email Address</span>
                <span className="text-gray-900 font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  {MOCK_USER.email}
                </span>
              </div>
              <div>
                <span className="block text-sm text-gray-500 mb-1">Location</span>
                <span className="text-gray-900 font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {MOCK_USER.location}
                </span>
              </div>
              <div>
                <span className="block text-sm text-gray-500 mb-1">Account Status</span>
                <span className="text-green-600 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  {MOCK_USER.storeStatus} User
                </span>
              </div>
            </div>
          </div>
        )}

        {/* --- JOBS TAB --- */}
        {activeTab === "jobs" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center border-b border-gray-100 px-2 py-2">
              <button 
                onClick={() => setSubTab("applications")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${subTab === "applications" ? "bg-blue-50 text-[#00a0e9]" : "text-gray-600 hover:bg-gray-50"}`}
              >
                Applications Received (0)
              </button>
              <button 
                onClick={() => setSubTab("applied")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${subTab === "applied" ? "bg-blue-50 text-[#00a0e9]" : "text-gray-600 hover:bg-gray-50"}`}
              >
                Jobs Applied (0)
              </button>
            </div>
            
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck className="w-10 h-10 text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {subTab === "applications" ? "No applications received" : "No jobs applied to"}
              </h3>
              <p className="text-gray-500 text-sm max-w-sm">
                When you {subTab === "applications" ? "receive applications for your job posts" : "apply for jobs"}, they will appear here.
              </p>
            </div>
          </div>
        )}

        {/* --- SAVED & LIKES & SUBSCRIPTIONS (Generic Empty States) --- */}
        {["saved", "likes", "subscriptions"].includes(activeTab) && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 py-24 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              {activeTab === "saved" && <Bookmark className="w-8 h-8 text-gray-300" />}
              {activeTab === "likes" && <Heart className="w-8 h-8 text-gray-300" />}
              {activeTab === "subscriptions" && <Bell className="w-8 h-8 text-gray-300" />}
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 capitalize">No {activeTab} yet</h3>
            <p className="text-gray-500 text-sm max-w-sm">
              You haven't {activeTab === "subscriptions" ? "subscribed to anything" : `${activeTab.replace('d', '')}d any ads`} yet.
            </p>
            <button className="mt-6 border border-[#00a0e9] text-[#00a0e9] px-6 py-2 rounded-md font-medium hover:bg-blue-50 transition-colors">
              Browse Ads
            </button>
          </div>
        )}

      </div>
    </div>
  )
}