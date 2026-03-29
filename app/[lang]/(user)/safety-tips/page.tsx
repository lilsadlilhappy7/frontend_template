// src/app/safety-tips/page.tsx
'use client';

import Image from 'next/image';

export default function SafetyTipsPage() {
  return (
    <main className="w-full bg-gray-100">
      {/* Add top & bottom spacing to push content away from navbar/footer */}
      <div className="pt-6 pb-80">
        <div className="max-w-xl mx-auto px-6">
          {/* Card */}
          <div className="bg-white rounded-lg shadow-base border border-gray-200 p-8">
            {/* Header: Shield + Titles (Khmer + English) */}
            <div className="flex items-start justify-center gap-3 mb-4">
              {/* Red Shield Icon */}
              <Image
                src="/images/warranty.png"
                alt="Safety Shield"
                width={42}
                height={42}
                className="mt-1" // Align icon with text
              />

              {/* Titles: Khmer + English, side by side */}
              <div>
                <h1 className="text-lg font-bold text-red-500">
                  ព័ត៌មានសុវត្ថិភាពសម្រាប់អ្នកទិញ
                </h1>
                <h2 className="text-lg text-center font-bold text-red-500">
                  Safety Tips for Buyers
                </h2>
              </div>
            </div>

            {/* Tips List */}
            <ol className="list-decimal pl-20 space-y-2">
              <li>
                <span className="block text-base text-gray-900">
                  មិនផ្ញើប្រាក់មុនពេលទទួល​ទំនិញ
                </span>
                <span className="block text-base text-gray-900">
                  Do not send money before receiving the goods
                </span>
              </li>
              <li>
                <span className="block text-base text-gray-900">
                  ត្រួតពិនិត្យទំនិញមុនពេលទិញ
                </span>
                <span className="block text-base text-gray-900">
                  Check the item before you buy
                </span>
              </li>
              <li>
                <span className="block text-base text-gray-900">
                  បង់ប្រាក់បន្ទាប់ពីទទួលទំនិញ
                </span>
                <span className="block text-base text-gray-900">
                  Payment after receiving the goods
                </span>
              </li>
              <li>
                <span className="block text-base text-gray-900">
                  ត្រូវជួបអ្នកលក់នៅទីតាំងដែលមានសុវត្ថិភាព
                </span>
                <span className="block text-base text-gray-900">
                  Meet the seller at a safe location
                </span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </main>
  );
}