"use client";

import { useState } from "react";
import Image from "next/image";
import ProfileAbout from "@/components/ui/about-profile";
import { Home, Info } from "lucide-react";

export default function ProfilePage() {

    const [previewImage, setPreviewImage] = useState<string | null>(null);

    const [activeTab, setActiveTab] = useState<"home" | "about">("about");

    return (
        <div className="w-full min-h-screen bg-slate-50">
            {/* 1. Full-Width Cover Section */}
            <div className="relative w-full h-[250px] md:h-[350px] bg-slate-200 overflow-hidden">
                {/* Blurred Background (Optional, for that professional look) */}
                <Image
                    src="/images/car-cover.jpg"
                    alt="Background Blur"
                    fill
                    onClick={() => setPreviewImage("/img/carpf.png")}

                    className="object-cover blur-2xl opacity-50 scale-110"
                />

                {/* Main Cover Photo - Note: max-w-6xl for a wider look */}
                <div className="relative h-full w-full max-w-6xl mx-auto shadow-2xl">
                    <Image
                        src="/img/carpf.png"
                        alt="Cover Photo"
                        fill
                        onClick={() => setPreviewImage("/img/carpf.png")}
                        className="object-cover cursor-pointer md:rounded-b-2xl"
                        priority
                    />
                </div>
            </div>
            {previewImage && (
                <div
                    className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                    onClick={() => setPreviewImage(null)}
                >

                </div>
            )}
            {/* 2. Centered Profile Details Section */}
            <div className="max-w-6xl mx-auto px-4 sm:px-4">
                <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6 -mt-16 md:-mt-22">
                    {/* Circular Avatar with a thicker border */}
                    <div className="relative h-32 w-32 md:h-44 md:w-44 rounded-full border-[6px] border-white bg-white shadow-xl overflow-hidden flex-shrink-0 z-10">
                        <Image
                            src="/img/carpf.png"
                            alt="Profile Avatar"
                            fill
                            onClick={() => setPreviewImage("/img/carpf.png")}
                            className="object-cover cursor-pointer"
                        />
                    </div>
                    {previewImage && (
                        <div
                            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                            onClick={() => setPreviewImage(null)}
                        >
                            <div className="relative max-w-4xl w-full px-4">
                                <Image
                                    src={previewImage}
                                    alt="Preview"
                                    width={1000}
                                    height={600}
                                    className="w-full h-auto rounded-lg"
                                />
                            </div>
                        </div>
                    )}
                    {/* User Info & Stats */}
                    <div className="flex-1 text-center md:text-left mt-3 md:mt-24">
                        <div className="flex items-center justify-center md:justify-start gap-8">
                            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
                               Chea Phath
                            </h1>
                            {/* Added Verified Badge to match Khmer24 */}
                            <div className="w-5 h-5 bg-[#00a8ff] rounded-full flex items-center justify-center text-[10px] text-white">
                                ✓
                            </div>
                        </div>

                        <p className="text-slate-500 font-medium text-[15px] mt-1">
                            @cheaphath
                        </p>

                        {/* Stats and Date Row */}
                        <div className="mt-2 space-y-1">
                            <div className="flex items-center justify-center md:justify-start gap-4 text-sm font-medium text-slate-600">
                                <span>
                                    <strong className="text-slate-900">0</strong> Following
                                </span>
                                <span>
                                    <strong className="text-slate-900">2</strong> Followers
                                </span>
                            </div>
                            <div className="text-[13px] text-slate-400 flex items-center justify-center md:justify-start gap-1">
                                📅 Joined 02, May 2024 • Verified
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons - Pushed to the bottom right */}
                    <div className="flex items-center gap-2 mb-2 md:mb-4">
                        <button className="flex items-center gap-2 px-6 py-2 bg-[#00a8ff] hover:bg-[#0097e6] text-white font-bold rounded-lg shadow-sm">
                            <span className="text-lg">+</span> Follow
                        </button>
                        <button className="flex items-center justify-center w-10 h-10 bg-white border border-slate-200 text-slate-400 rounded-lg hover:bg-slate-50">
                            <span className="mb-2 font-bold">...</span>
                        </button>
                    </div>
                </div>

                {/* 3. Navigation Tabs (Home / About) */}
                <div className="relative mt-8 w-full border-t border-slate-100">
                    <div className="flex w-full">
                        {/* Home Tab */}
                        <button
                            onClick={() => setActiveTab("home")}
                            className={`relative flex-1 flex items-center justify-center gap-2 py-4 font-bold text-[15px] transition-all ${activeTab === "home"
                                ? "bg-[#f0f9ff] text-[#00a8ff]"
                                : "bg-white text-slate-500 hover:bg-slate-50"
                                }`}
                        >
                            <Home
                                className={`w-5 h-5 ${activeTab === "home" ? "text-[#00a8ff]" : "text-slate-400"}`}
                            />
                            Home
                            {/* Active Bottom Indicator */}
                            {activeTab === "home" && (
                                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#00a8ff]" />
                            )}
                        </button>

                        {/* About Tab */}
                        <button
                            onClick={() => setActiveTab("about")}
                            className={`relative flex-1 flex items-center justify-center gap-2 py-4 font-bold text-[15px] transition-all ${activeTab === "about"
                                ? "bg-[#f0f9ff] text-[#00a8ff]"
                                : "bg-white text-slate-500 hover:bg-slate-50"
                                }`}
                        >
                            <Info
                                className={`w-5 h-5 ${activeTab === "about" ? "text-[#00a8ff]" : "text-slate-400"}`}
                            />
                            About
                            {/* Active Bottom Indicator */}
                            {activeTab === "about" && (
                                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#00a8ff]" />
                            )}
                        </button>
                    </div>
                </div>
                {/* 3. Conditional Rendering */}
                <div className="bg-slate-50 min-h-[400px] pb-10">
                    {" "}
                    {/* Added background to match image_e12243.png */}
                    {activeTab === "home" ? (
                        // PASTE THE NEW CODE HERE
                        <div className="max-w-6xl mx-auto mt-4">
                            {/* Main Container */}
                            <div className="bg-white p-4 rounded-none shadow-sm border border-slate-100">
                                <div className="flex flex-col md:flex-row gap-3">
                                    {/* 1. Search Input Group */}
                                    <div className="relative flex-1">
                                        <input
                                            type="text"
                                            placeholder="Search..."
                                            className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 placeholder:text-slate-400 transition-all"
                                        />
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                                />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* 2. Filter Button */}
                                    <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 rounded-md text-slate-500 text-sm font-medium hover:bg-slate-50 transition-colors">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                                            />
                                        </svg>
                                        Filter
                                    </button>
                                </div>

                                {/* 3. Bottom Row: Location & View Toggles */}
                                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                                    <div className="flex items-center gap-2 text-[#00a8ff] text-sm font-semibold cursor-pointer hover:underline">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                        </svg>
                                        Location
                                    </div>

                                    <div className="flex items-center gap-3 text-slate-400">
                                        <button className="hover:text-slate-600 transition-colors">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-6 w-6"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 6h16M4 12h16M4 18h16"
                                                />
                                            </svg>
                                        </button>
                                        <button className="text-slate-600">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-6 w-6"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Message below the bar */}
                            <div className="text-center py-20 text-slate-400 text-sm">
                                No active ads to display.
                            </div>
                        </div>
                    ) : (
                        <ProfileAbout />
                    )}
                </div>
            </div>
        </div>
    );
}