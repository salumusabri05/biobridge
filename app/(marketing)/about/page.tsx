"use client";

import React from "react";
import Link from "next/link";

export default function AboutPage() {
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
          05 / Team & Origin
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          About the Project
        </h1>
        <p className="text-sm text-slate-550 leading-relaxed max-w-xl">
          Academic research meets community healthcare platforms to solve device interoperability.
        </p>
      </div>

      {/* Origin Details */}
      <div className="flex flex-col gap-6 text-slate-650 leading-relaxed text-sm">
        <h2 className="text-lg font-bold text-slate-900">Muhimbili University & Smartcare Collaboration</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-4">
            <p>
              BioBridge was conceptualized and engineered by <strong>a Biomedical Engineering student at Muhimbili University of Health and Allied Sciences (MUHAS)</strong>. 
            </p>
            <p>
              The project addresses a critical gap in regional healthcare tech: the extreme difficulty of connecting standard patient monitors to software. In many Tanzanian clinics, vital monitoring devices are locked behind proprietary formats, and custom driver development is too expensive or complex.
            </p>
            <p>
              By partnering with <strong>Smartcare Africa Foundation</strong>, the middleware was given a concrete test case: enabling community healthcare workers in the Kagera Region to collect vital stats on portable patient sensors and instantly feed them to cloud databases, allowing remote clinicians to review patient health in real-time.
            </p>
          </div>
          <div className="md:col-span-5 border border-slate-200 rounded-sm overflow-hidden bg-slate-50 shadow-sm">
            <img 
              src="/images/A_flat,_understated_vector_illustration_202607021854.jpeg" 
              alt="Academic & Humanitarian Partnership" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>

      {/* Partners List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
        
        <div className="border border-slate-200 p-5 rounded-sm bg-slate-50 flex flex-col gap-2">
          <h4 className="font-bold text-sm text-slate-900">MUHAS Academic Hub</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Muhimbili University of Health and Allied Sciences (Dar es Salaam) provides academic oversight, clinical verification standards, and research support for BioBridge.
          </p>
          <a 
            href="https://www.muhas.ac.tz" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-xs font-mono font-bold text-[#00979D] hover:underline mt-auto"
          >
            Visit MUHAS Website →
          </a>
        </div>

        <div className="border border-slate-200 p-5 rounded-sm bg-slate-50 flex flex-col gap-2">
          <h4 className="font-bold text-sm text-slate-900">Smartcare Africa Foundation</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Smartcare Africa drives the community health integration, providing deployment testing, clinical coordination in rural Kagera, and developer resources.
          </p>
          <a 
            href="https://www.smartcareafrica.org" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-xs font-mono font-bold text-[#00979D] hover:underline mt-auto"
          >
            Visit Smartcare Africa →
          </a>
        </div>

      </div>

      {/* End CTA */}
      <div className="flex justify-between items-center pt-8 border-t border-slate-200">
        <span className="text-xs text-slate-500 font-mono">Read Pilot Case Study</span>
        <Link 
          href="/case-study" 
          className="bg-[#00979D] hover:bg-[#008184] text-white text-xs font-mono font-bold py-2.5 px-4 rounded-sm transition-all"
        >
          View Case Study →
        </Link>
      </div>

    </div>
  );
}
