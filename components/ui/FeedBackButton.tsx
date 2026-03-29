'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function FeedbackButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null);

  // Apply rotation only on the client (after hydration)
  useEffect(() => {
    if (buttonRef.current) {
      buttonRef.current.style.transform = 'translateY(-50%) rotate(-90deg)';
      buttonRef.current.style.transformOrigin = 'right center';
    }
  }, []);

  return (
    <Link
      href="/feedback"
      ref={buttonRef}
      className="
        fixed 
        right-4 
        top-1/2 
        -translate-y-1/2 
        bg-blue-600 
        text-white 
        px-2 
        py-3 
        rounded-tl-lg 
        rounded-bl-lg 
        shadow-lg 
        hover:bg-blue-700 
        transition-all 
        duration-200 
        z-50
        text-xs 
        font-medium 
        tracking-wide
        whitespace-nowrap
      "
    >
      Feedback
    </Link>
  );
}