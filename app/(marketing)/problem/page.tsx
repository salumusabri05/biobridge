"use client";

import React from "react";
import Link from "next/link";

export default function ProblemPage() {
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
          01 / Core Challenge
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          The Vitals Integration Bottleneck
        </h1>
        <p className="text-sm text-slate-550 leading-relaxed max-w-xl">
          Understanding the hardware fragmentation and clinical limits that BioBridge is proposed to solve.
        </p>
      </div>

      {/* Deep Dive Section */}
      <div className="flex flex-col gap-6 text-slate-650 leading-relaxed text-sm">
        <h2 className="text-lg font-bold text-slate-900">
          The Problem of Custom Device Integration
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-4">
            <p>
              Every new biomedical sensor—whether a pulse oximeter, heart rate monitor, glucose meter, or thermometers—communicates in its own proprietary wiring protocol and raw signal language. A developer who wants to build a patient dashboard or record system using data from several sensors traditionally has to write separate integration code for every single device.
            </p>
            <p>
              This custom integration work must be repeated for every project. In resource-constrained clinical settings, this massive setup overhead slows down digital health development. Developers spend weeks or months resolving low-level serial communication and data mapping problems, leaving less time to build clinician-facing alert features or diagnosis aids.
            </p>
          </div>
          <div className="md:col-span-5 border border-slate-200 rounded-sm overflow-hidden bg-slate-50 shadow-sm">
            <img 
              src="/images/A_clean_flat_vector_diagram_202607021853.jpeg" 
              alt="Hardware Integration Fragmentation" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>

      {/* Expected Outcomes (Why It Matters) */}
      <div className="flex flex-col gap-6 pt-6 border-t border-slate-200">
        <h2 className="text-lg font-bold text-slate-900">
          Expected Outcomes: Why Standardization Matters
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
          
          <div className="border border-slate-200 p-5 rounded-sm bg-slate-50 flex flex-col gap-3 shadow-sm">
            <span className="font-mono text-[10px] font-bold text-[#00979D]">01. SETUP SPEED</span>
            <h3 className="font-bold text-sm text-slate-800">Rapid Development</h3>
            <p className="text-[11.5px] text-slate-500 leading-relaxed">
              Standardizing device outputs allows web and mobile developers to hook sensor feeds directly into standard APIs, skipping low-level serial bus configurations.
            </p>
          </div>

          <div className="border border-slate-200 p-5 rounded-sm bg-slate-50 flex flex-col gap-3 shadow-sm">
            <span className="font-mono text-[10px] font-bold text-[#00979D]">02. PATIENT SAFETY</span>
            <h3 className="font-bold text-sm text-slate-800">Reliable Data Integrity</h3>
            <p className="text-[11.5px] text-slate-500 leading-relaxed">
              Raw sensor signals undergo baseline drift corrections and schema validations at the edge, reducing data mapping errors and noisy vital records.
            </p>
          </div>

          <div className="border border-slate-200 p-5 rounded-sm bg-slate-50 flex flex-col gap-3 shadow-sm">
            <span className="font-mono text-[10px] font-bold text-[#00979D]">03. LOCAL UTILITY</span>
            <h3 className="font-bold text-sm text-slate-800">Rural Ready Buffer</h3>
            <p className="text-[11.5px] text-slate-500 leading-relaxed">
              Built to withstand unstable power and cellular grids. In offline settings, the middleware caches vital packages locally, forwarding them upon reconnect.
            </p>
          </div>

        </div>
      </div>

      {/* Next Actions */}
      <div className="flex justify-between items-center pt-8 border-t border-slate-200">
        <span className="text-xs text-slate-500 font-mono">Next: Explore How It Works</span>
        <Link 
          href="/architecture" 
          className="bg-[#00979D] hover:bg-[#008184] text-white text-xs font-mono font-bold py-2.5 px-4 rounded-sm transition-all"
        >
          View System Architecture →
        </Link>
      </div>

    </div>
  );
}
