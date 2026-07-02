"use client";

import React from "react";
import Link from "next/link";

export default function RoadmapPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col gap-12">
      
      {/* Back button */}
      <Link href="/" className="text-xs font-mono font-bold text-slate-500 hover:text-[#00979D] flex items-center gap-1.5 self-start">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Overview
      </Link>

      {/* Header */}
      <div className="flex flex-col gap-3 pb-6 border-b border-slate-200">
        <span className="font-mono text-xs font-bold text-[#00979D] uppercase tracking-wider">
          04 / Project Milestones
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Development Roadmap
        </h1>
        <p className="text-sm text-slate-550 leading-relaxed max-w-xl">
          Tracking the progress of standardizing open-source biomedical middleware.
        </p>
      </div>

      {/* Roadmap Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Milestones */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Step 1 */}
          <div className="border border-slate-200 bg-slate-50 p-6 rounded-sm flex items-start gap-4 shadow-sm relative">
            <span className="font-mono text-2xl font-extrabold text-[#00979D] leading-none">01</span>
            <div className="flex-grow">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-sm text-slate-900">Vitals Schema Standardization</h3>
                <span className="font-mono text-[9px] text-emerald-600 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-250 font-bold uppercase">
                  Completed
                </span>
              </div>
              <p className="text-xs text-slate-550 mt-1 leading-relaxed">
                Define the open JSON schemas for vital recordings, specifying exact naming conventions, quality tags, and timestamp fields for heart rate (BPM) and blood oxygenation (SpO2).
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="border border-slate-200 bg-slate-50 p-6 rounded-sm flex items-start gap-4 shadow-sm relative">
            <span className="font-mono text-2xl font-extrabold text-[#00979D] leading-none">02</span>
            <div className="flex-grow">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-sm text-slate-900">ESP32 Hardware Client Drivers</h3>
                <span className="font-mono text-[9px] text-[#00979D] px-2 py-0.5 rounded bg-[#00979D]/10 border border-[#00979D]/30 font-bold uppercase">
                  Active Phase
                </span>
              </div>
              <p className="text-xs text-slate-550 mt-1 leading-relaxed">
                Developing official Arduino C++ library templates. This includes hardware setup codes for MAX30102 to stream directly to standard BioBridge middleware endpoints.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="border border-slate-200 bg-slate-50 p-6 rounded-sm flex items-start gap-4 shadow-sm opacity-85 relative">
            <span className="font-mono text-2xl font-extrabold text-slate-400 leading-none">03</span>
            <div className="flex-grow">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-sm text-slate-900">Secured Gateways (mTLS)</h3>
                <span className="font-mono text-[9px] text-slate-400 px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-bold uppercase">
                  Scheduled
                </span>
              </div>
              <p className="text-xs text-slate-550 mt-1 leading-relaxed">
                Implementing authentication rules at the edge gateway to restrict vitals injection to verified MAC addresses or client certificates.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="border border-slate-200 bg-slate-50 p-6 rounded-sm flex items-start gap-4 shadow-sm opacity-85 relative">
            <span className="font-mono text-2xl font-extrabold text-slate-400 leading-none">04</span>
            <div className="flex-grow">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-sm text-slate-900">Field Trial & Evaluation</h3>
                <span className="font-mono text-[9px] text-slate-400 px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-bold uppercase">
                  Scheduled
                </span>
              </div>
              <p className="text-xs text-slate-550 mt-1 leading-relaxed">
                Trial deployment in Kagera clinics with community health workers using local battery-powered node setups.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Timeline Card */}
        <div className="lg:col-span-5 border border-slate-200 rounded-sm overflow-hidden bg-white p-4 shadow-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-3">
            Milestone Pipeline Blueprint
          </span>
          <img 
            src="/images/project_roadmap_illustration.png" 
            alt="BioBridge Milestone Pipeline" 
            className="w-full h-auto object-cover rounded-sm"
          />
        </div>

      </div>

      {/* Get Involved / Github */}
      <div className="flex flex-col gap-6 pt-6 border-t border-slate-200">
        <h2 className="text-lg font-bold text-slate-900">Open Source & Get Involved</h2>
        <p className="text-xs text-slate-550 leading-relaxed">
          BioBridge is an open source project. We invite firmware developers, clinical interface designers, and NGOs interested in patient remote-tracking to contribute.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
          
          {/* Box 1 */}
          <div className="border border-slate-200 p-5 rounded-sm bg-white shadow-sm flex flex-col items-start gap-3">
            <span className="font-mono text-xs font-bold text-[#00979D]">FOR DEVELOPERS</span>
            <h4 className="font-bold text-sm text-slate-800">Github Repository</h4>
            <p className="text-[11.5px] text-slate-500 leading-relaxed">
              Access driver schemas, sample code payloads, and instructions to run client gateways locally.
            </p>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-xs font-mono font-bold text-[#00979D] hover:underline mt-auto"
            >
              GitHub Code Base →
            </a>
          </div>

          {/* Box 2 */}
          <div className="border border-slate-200 p-5 rounded-sm bg-white shadow-sm flex flex-col items-start gap-3">
            <span className="font-mono text-xs font-bold text-[#00979D]">FOR COLLABORATORS</span>
            <h4 className="font-bold text-sm text-slate-800">NGO Partnership</h4>
            <p className="text-[11.5px] text-slate-500 leading-relaxed">
              Help fund low-cost sensor components, establish pilot clinics, or audit clinical safety.
            </p>
            <a 
              href="mailto:contact@smartcareafrica.org" 
              className="text-xs font-mono font-bold text-[#00979D] hover:underline mt-auto"
            >
              Contact Team →
            </a>
          </div>

        </div>
      </div>

      {/* Next Actions */}
      <div className="flex justify-between items-center pt-8 border-t border-slate-200">
        <span className="text-xs text-slate-500 font-mono">Next: Read About Origin</span>
        <Link 
          href="/about" 
          className="bg-[#00979D] hover:bg-[#008184] text-white text-xs font-mono font-bold py-2.5 px-4 rounded-sm transition-all"
        >
          View Team Origin →
        </Link>
      </div>

    </div>
  );
}
