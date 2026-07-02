"use client";

import React from "react";
import Link from "next/link";

export default function CaseStudyPage() {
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
          03 / Field Evaluation
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Smartcare Africa Pilot
        </h1>
        <p className="text-sm text-slate-550 leading-relaxed max-w-xl">
          A real-world evaluation framework connecting portable vital sign nodes to cloud clinical platforms.
        </p>
      </div>

      {/* Narrative */}
      <div className="flex flex-col gap-6 text-slate-650 leading-relaxed text-sm">
        <h2 className="text-lg font-bold text-slate-900">
          Tanzania Pilot Trial Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-4">
            <p>
              In collaboration with the <strong>Smartcare Africa Foundation</strong>, the BioBridge protocol is being evaluated in a pilot program located in the <strong>Kagera Region of northwestern Tanzania</strong>.
            </p>
            <p>
              Community health workers visiting patients in rural clinics are equipped with low-cost, handheld vital signs boxes. These boxes contain a <strong>MAX30102 pulse oximeter + heart rate sensor</strong> linked to an <strong>ESP32 microcontroller</strong>. 
            </p>
            <p>
              When the worker clips the sensor onto a patient's finger, the ESP32 filters the signal, calculates heart rate and oxygen saturation (SpO2), and transmits clean JSON objects over local Wi-Fi hotspots to a local edge-gateway running BioBridge.
            </p>
            <div className="border-l-4 border-[#00979D] pl-4 italic bg-slate-50 py-3 pr-2 text-slate-700">
              "The main goal of this evaluation is to prove that a standard, low-cost sensor box ($15 USD target cost) can securely stream patient vitals to remote clinicians, eliminating custom driver setup."
            </div>
          </div>
          <div className="md:col-span-5 border border-slate-200 rounded-sm overflow-hidden bg-slate-50 shadow-sm">
            <img 
              src="/images/Health_monitoring_icon_scenario_2K_202607021854.jpeg" 
              alt="Health Monitoring Pilot Scenario" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>

      {/* Specs Card */}
      <div className="border border-slate-200 rounded-sm bg-white p-6 shadow-sm flex flex-col gap-4">
        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
          PILOT PROTOCOL METRICS
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 font-mono text-xs text-slate-700">
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500 font-semibold">Active Sensors</span>
            <span>MAX30102 (BPM & SpO2)</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500 font-semibold">Node Hardware</span>
            <span>ESP32 Wi-Fi SoC</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500 font-semibold">Gateway Core</span>
            <span>Express Backend Edge Node</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500 font-semibold">Transmission Sec</span>
            <span>mTLS client verification</span>
          </div>
        </div>
      </div>



      {/* Next Actions */}
      <div className="flex justify-between items-center pt-8 border-t border-slate-200">
        <span className="text-xs text-slate-500 font-mono">Next: Read Project Roadmap</span>
        <Link 
          href="/roadmap" 
          className="bg-[#00979D] hover:bg-[#008184] text-white text-xs font-mono font-bold py-2.5 px-4 rounded-sm transition-all"
        >
          View Roadmap & Github →
        </Link>
      </div>

    </div>
  );
}
