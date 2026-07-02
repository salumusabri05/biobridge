"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ArchitecturePage() {
  const [activeTab, setActiveTab] = useState<"payload" | "firmware">("payload");

  const codeSnippets = {
    payload: `{
  "device_id": "esp32-001",
  "patient_id": "sha-anon-092",
  "timestamp": "2026-07-02T15:34:14Z",
  "readings": {
    "heart_rate_bpm": 74,
    "spo2_percent": 98
  },
  "signal_quality": "good"
}`,
    firmware: `#include <Wire.h>
#include "MAX30105.h"

MAX30105 particleSensor;

void setup() {
  Serial.begin(115200);
  if (!particleSensor.begin(Wire, I2C_SPEED_FAST)) {
    Serial.println("MAX30102 sensor not found.");
    while (1);
  }
  particleSensor.setup(); 
}

void loop() {
  float irValue = particleSensor.getIR();
  // Vitals calculation & JSON POST logic here...
  delay(1000);
}`
  };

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
          02 / Architecture & Dataflow
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          How BioBridge Works
        </h1>
        <p className="text-sm text-slate-550 leading-relaxed max-w-xl">
          The three-tier framework separating low-level hardware acquisition from software application consumption.
        </p>
      </div>

      {/* Diagram */}
      <div className="border border-slate-200 rounded-sm bg-slate-50 p-6 flex flex-col items-center">
        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-6">
          SYSTEM ARCHITECTURE DATAFLOW
        </span>
        
        <div className="w-full overflow-x-auto py-2 flex justify-center">
          <div className="min-w-[650px] relative flex items-center justify-between px-8 py-4">
            
            {/* Node A */}
            <div className="flex flex-col items-center gap-2 z-10">
              <div className="border border-slate-200 bg-white p-4 rounded-sm flex flex-col items-center w-36 shadow-sm">
                <span className="text-[9px] font-mono font-bold text-[#00979D]">BIOMEDICAL NODE</span>
                <span className="text-xs font-bold mt-1">MAX30102 Sensor</span>
                <span className="text-[9px] font-mono text-slate-400 mt-0.5">I2C / SPI</span>
              </div>
            </div>

            {/* Arrow 1 */}
            <div className="flex-1 h-[1px] bg-slate-350 relative mx-4 flex items-center justify-center">
              <div className="absolute right-0 w-1.5 h-1.5 border-t border-r border-slate-450 transform rotate-45"></div>
              <span className="absolute -top-4 font-mono text-[9px] text-slate-400">Raw Waveform</span>
            </div>

            {/* Node B */}
            <div className="flex flex-col items-center gap-2 z-10">
              <div className="border border-[#00979D] bg-white p-4 rounded-sm flex flex-col items-center w-40 shadow-sm relative">
                <span className="absolute -top-2 bg-[#00979D] text-white text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-sm">
                  ESP32 NODE
                </span>
                <span className="text-[9px] font-mono font-bold text-slate-400 mt-1">TRANSLATOR</span>
                <span className="text-xs font-bold mt-1">BioBridge Client</span>
                <span className="text-[9px] font-mono text-slate-400 mt-0.5">Wi-Fi Stream</span>
              </div>
            </div>

            {/* Arrow 2 */}
            <div className="flex-1 h-[1px] bg-slate-350 relative mx-4 flex items-center justify-center">
              <div className="absolute right-0 w-1.5 h-1.5 border-t border-r border-slate-450 transform rotate-45"></div>
              <span className="absolute -top-4 font-mono text-[9px] text-[#00979D] font-semibold">JSON Payloads</span>
            </div>

            {/* Node C */}
            <div className="flex flex-col items-center gap-2 z-10">
              <div className="border border-slate-200 bg-white p-4 rounded-sm flex flex-col items-center w-36 shadow-sm">
                <span className="text-[9px] font-mono font-bold text-slate-500">CONSUMER</span>
                <span className="text-xs font-bold mt-1">EMR / Dashboard</span>
                <span className="text-[9px] font-mono text-slate-400 mt-0.5">REST / WebSockets</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Layer Description */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-bold text-[#00979D]">STAGE 01</span>
          <h4 className="font-bold text-slate-900">Hardware Node</h4>
          <p className="text-xs text-slate-550 leading-relaxed">
            Consists of microcontrollers (ESP32) physically wired to bio-sensors. The firmware applies noise filtering and digital signal processing, smoothing waveforms locally before routing.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-bold text-[#00979D]">STAGE 02</span>
          <h4 className="font-bold text-slate-900">Middleware Gateway</h4>
          <p className="text-xs text-slate-550 leading-relaxed">
            Authenticates incoming nodes, validates that vital metrics map properly to clinical ranges, secures packet transit (SSL/TLS), and handles buffer caching during grid outages.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-bold text-[#00979D]">STAGE 03</span>
          <h4 className="font-bold text-slate-900">API Delivery Layer</h4>
          <p className="text-xs text-slate-550 leading-relaxed">
            Serves standardized, unified vitals schemas over REST APIs or real-time WebSockets to consuming clinician dashboards or electronic medical record systems.
          </p>
        </div>

      </div>

      {/* Detailed Technical Flow Illustration */}
      <div className="border border-slate-200 rounded-sm overflow-hidden bg-white p-4 shadow-sm">
        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-3">
          Detailed Telemetry Pipeline Illustration
        </span>
        <img 
          src="/images/Data_flow_diagram_illustration_2K_202607021850.jpeg" 
          alt="BioBridge Data Flow Diagram Detailed" 
          className="w-full h-auto rounded-sm object-cover"
        />
      </div>

      {/* Code Snippets Viewer */}
      <div className="flex flex-col border border-slate-200 rounded-sm bg-white overflow-hidden shadow-sm">
        <div className="flex border-b border-slate-200 bg-slate-50 font-mono text-[11px] text-slate-500">
          <button
            onClick={() => setActiveTab("payload")}
            className={`px-4 py-2.5 font-bold transition-all border-r border-slate-200 ${
              activeTab === "payload" ? "bg-white text-[#00979D]" : "hover:text-slate-800"
            }`}
          >
            standard_vitals.json (API Output)
          </button>
          <button
            onClick={() => setActiveTab("firmware")}
            className={`px-4 py-2.5 font-bold transition-all border-r border-slate-200 ${
              activeTab === "firmware" ? "bg-white text-[#00979D]" : "hover:text-slate-800"
            }`}
          >
            sensor_driver.ino (ESP32 Firmware)
          </button>
        </div>
        
        <div className="p-4 overflow-auto max-h-[350px] font-mono text-[11px] text-slate-700 bg-white">
          <pre className="whitespace-pre-wrap">{codeSnippets[activeTab]}</pre>
        </div>
      </div>

      {/* Next Actions */}
      <div className="flex justify-between items-center pt-8 border-t border-slate-200">
        <span className="text-xs text-slate-500 font-mono">Next: Read Case Study Details</span>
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
