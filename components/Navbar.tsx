"use client";

import Link from "next/link";

interface NavbarProps {
  collegeName?: string;
}

export default function Navbar({ collegeName }: NavbarProps) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
              <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
              <path d="M9 22V12h6v10" fill="rgba(255,255,255,0.45)" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-xl tracking-tight">
              <span className="text-green-700">Uni</span>
              <span className="text-gray-800">Trade</span>
            </span>
            {collegeName && (
              <span className="text-[10px] text-green-600 font-semibold truncate max-w-[180px]">
                {collegeName}
              </span>
            )}
          </div>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border-2 border-green-600 text-green-700 rounded-lg text-sm font-semibold hover:bg-green-50 transition-colors hidden sm:block">
            Login
          </button>
          <Link
            href="/signup"
            className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
