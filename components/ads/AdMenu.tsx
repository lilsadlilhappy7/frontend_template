// src/app/components/ads/AdMenu.tsx

'use client'

import { useRef } from "react";
import { useClickOutside } from "@/hooks copy/useClickOutside";
import Image from "next/image";

interface Props {
  onClose: () => void;
}

export default function AdMenu({ onClose }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  useClickOutside(ref as React.RefObject<HTMLElement>, onClose);

  const items = [
    { name: "View Profile", img: "/menu-icon/profile.png" },
    { name: "Share", img: "/menu-icon/share.png" },
    { name: "Save", img: "/menu-icon/save.png" },
    { name: "Report", img: "/menu-icon/report.png" },
  ];

  return (
    <div
      ref={ref}
      className="absolute right-2 top-10 w-44 bg-white rounded-xl shadow-lg z-50"
    >
      {items.map((item) => (
        <button
          key={item.name}
          className="w-full px-4 py-2 text-sm text-left hover:bg-gray-100 flex items-center gap-3"
        >
          <Image
            src={item.img}
            alt={item.name}
            width={20}
            height={20}
            className="w-5 h-5"
            loading="lazy"
          />
          {item.name}
        </button>
      ))}
      <button
        onClick={onClose}
        className="w-full border-t px-4 py-2 text-sm hover:bg-gray-100 flex items-center justify-center"
      >
        Cancel
      </button>
    </div>
  );
}