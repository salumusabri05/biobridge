"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Helper to check if link is active
  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased flex flex-col">
      {/* Sticky Navigation Header */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
              <svg className="w-8 h-8 text-[#00979D]" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C16.28 22 19.89 19.31 21.28 15.5C21.6 14.6 22.4 14 23.4 14H25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M28 2C33.52 2 38 6.48 38 12C38 17.52 33.52 22 28 22C23.72 22 20.11 19.31 18.72 15.5C18.4 14.6 17.6 14 16.6 14H15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <circle cx="28" cy="12" r="2" fill="currentColor" />
              </svg>
              <div className="flex flex-col">
                <span className="font-mono text-lg font-bold tracking-tight text-slate-900 leading-none">
                  BIOBRIDGE
                </span>
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest leading-none mt-1">
                  Open Middleware
                </span>
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link 
                href="/" 
                className={`transition-colors py-1 ${
                  isActive("/") ? "text-[#00979D] border-b-2 border-[#00979D]" : "text-slate-600 hover:text-[#00979D]"
                }`}
              >
                Overview
              </Link>
              <Link 
                href="/problem" 
                className={`transition-colors py-1 ${
                  isActive("/problem") ? "text-[#00979D] border-b-2 border-[#00979D]" : "text-slate-600 hover:text-[#00979D]"
                }`}
              >
                The Problem
              </Link>
              <Link 
                href="/architecture" 
                className={`transition-colors py-1 ${
                  isActive("/architecture") ? "text-[#00979D] border-b-2 border-[#00979D]" : "text-slate-600 hover:text-[#00979D]"
                }`}
              >
                How It Works
              </Link>
              <Link 
                href="/case-study" 
                className={`transition-colors py-1 ${
                  isActive("/case-study") ? "text-[#00979D] border-b-2 border-[#00979D]" : "text-slate-600 hover:text-[#00979D]"
                }`}
              >
                Pilot Case Study
              </Link>
              <Link 
                href="/roadmap" 
                className={`transition-colors py-1 ${
                  isActive("/roadmap") ? "text-[#00979D] border-b-2 border-[#00979D]" : "text-slate-600 hover:text-[#00979D]"
                }`}
              >
                Roadmap & Source
              </Link>
              <Link 
                href="/docs" 
                className={`transition-colors py-1 ${
                  isActive("/docs") ? "text-[#00979D] border-b-2 border-[#00979D]" : "text-slate-600 hover:text-[#00979D]"
                }`}
              >
                API & Docs
              </Link>
              <Link 
                href="/about" 
                className={`transition-colors py-1 ${
                  isActive("/about") ? "text-[#00979D] border-b-2 border-[#00979D]" : "text-slate-600 hover:text-[#00979D]"
                }`}
              >
                About
              </Link>
            </div>

            {/* Header Action Button */}
            <div className="flex items-center gap-3">
            </div>

          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-[#00979D]">BIOBRIDGE</span>
            <span className="text-[10px] text-slate-400">© 2026</span>
          </div>

          <div className="flex gap-6 text-xs text-slate-500">
            <a href="https://www.muhas.ac.tz" target="_blank" rel="noopener noreferrer" className="hover:underline">MUHAS</a>
            <a href="https://www.smartcareafrica.org" target="_blank" rel="noopener noreferrer" className="hover:underline">Smartcare Africa Foundation</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
            <a href="mailto:contact@smartcareafrica.org" className="hover:underline">Contact</a>
          </div>

        </div>
      </footer>
    </div>
  );
}
