// src/app/components/layout/Footer.tsx
'use client'

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
 const [mounted, setMounted] = useState(false)
    const params = useParams()
    // 1. Move the lang definition inside the component using it
    const lang = params?.lang || "en"
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Back To Top Button */}
       {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-75 z-50 
               w-8 h-11 flex items-center justify-center
               bg-white-900 text-gray-700 
               border border-gray-300 rounded
               shadow hover:bg-gray-500 hover:text-gray-700 transition-colors"
          aria-label="Back to top"
        >
          {/* ✅ Bootstrap Icon */}
          <i className="bi bi-chevron-up text-sm"></i>
        </button>
      )}


      {/* Footer */}
      {/* <div className="w-full bg-white">
        <Image
          src="/images/khmer24-skyline.png"
          alt="Khmer24 skyline"
          width={1920}
          height={1080}
          priority
          className="w-full h-20 object-contain"
        />
      </div> */}
      

      <footer className="bg-[#006BA6] text-white pt-5 pb-1 mt-0">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Khmer24 Skyline Strip */}

          {/* Follow */}
          <div>
            <h3 className="font-semibold mb-3 text-sm">Follow PSA-NPIC</h3>

            <div className="space-y-4 text-sm">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/khmer24"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:opacity-80"
              >
                <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center">
                  <img
                    src="/footer/facebook.png"
                    alt="Facebook"
                    className="w-5 h-5"
                  />
                </div>
                Facebook
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/@khmer24"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:opacity-80"
              >
                <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center">
                  <img
                    src="/footer/youtube.png"
                    alt="YouTube"
                    className="w-5 h-5"
                  />
                </div>
                YouTube
              </a>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Customer Service</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={`/${lang}/contact-us`} className="hover:opacity-80">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/privacy-policy`} className="hover:opacity-80">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/account-deletion`} className="hover:opacity-80">
                  Account Deletion
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful Information */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Useful Information</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={`/${lang}/safety-tips`} className="hover:opacity-80">
                  Safety Tips
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/posting-rule`} className="hover:opacity-80">
                  Posting Rule
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/feedback`} className="hover:opacity-80">
                  Feedback
                </Link>
              </li>
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">
              Download PSA-NPIC app for FREE
            </h3>

            <div className="flex gap-3 mb-4">
              {/* QR (NOT CLICKABLE) */}
              <div className="bg-white p-1  rounded">
                <img
                  src="/footer/qr-code.png"
                  alt="QR"
                  className="h-24 w-auto"
                />
              </div>

              {/* App Links */}
              <div className="flex flex-col gap-2">
                <a
                  href="https://apps.apple.com/kh/app/khmer24/id1133793397"
                  target="_blank"
                >
                  <img src="/footer/appstore.png" className="h-8 w-auto" />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=khmer24.com"
                  target="_blank"
                >
                  <img src="/footer/google-play.png" className="h-8 w-auto" />
                </a>
                <a
                  href="https://appgallery.huawei.com/app/C101222555"
                  target="_blank"
                >
                  <img src="/footer/appgallery.png" className="h-8 w-auto" />
                </a>
              </div>
            </div>

            {/* Payment Logos (DISPLAY ONLY) */}
            <div className="flex items-center gap-2 mt-2 flex-nowrap">
              <span className="text-sm whitespace-nowrap">We accept:</span>

              {[
                "/logos/aba.png",
                "/logos/khqr.png",
                "/logos/visa.png",
                "/logos/mastercard.png",
                "/logos/unionpay.png",
                "/logos/jbc.png",
              ].map((src, i) => (
                <div
                  key={i}
                  className="bg-white rounded h-8 px-2 flex items-center"
                >
                  <img
                    src={src}
                    alt="payment"
                    className="h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
