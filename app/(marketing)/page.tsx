"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Home() {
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
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="w-12 h-12 rounded-sm border border-slate-200 overflow-hidden shadow-sm bg-white p-1">
              <img 
                src="/images/BioBridge_logo_mark_2K_202607021847.jpeg" 
                alt="BioBridge Logo Mark" 
                className="w-full h-full object-contain"
              />
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              BioBridge
            </h1>

            <p className="text-xl font-semibold text-slate-700 leading-relaxed max-w-xl">
              The interoperability layer between biomedical sensors and modern health platforms.
            </p>

            <p className="text-sm text-slate-500 leading-relaxed max-w-xl">
              BioBridge abstracts hardware-specific protocols to translate raw biomedical sensor signals into standardized, secure JSON payloads ready for clinical records, dashboard nodes, and health networks.
            </p>

            <div className="flex flex-wrap gap-4 mt-2 w-full sm:w-auto">
              <Link 
                href="/case-study"
                className="w-full sm:w-auto text-center bg-[#00979D] hover:bg-[#008184] text-white text-xs font-mono font-bold py-3.5 px-6 rounded-sm transition-all"
              >
                See Pilot Case Study
              </Link>
            </div>
          </div>

          {/* Right Code Viewer */}
          <div className="lg:col-span-5 w-full flex flex-col border border-slate-200 rounded-sm bg-white overflow-hidden shadow-sm">
            <div className="flex border-b border-slate-200 bg-slate-50 font-mono text-[11px] text-slate-500">
              <button
                onClick={() => setActiveTab("payload")}
                className={`px-4 py-2.5 font-bold transition-all border-r border-slate-200 ${
                  activeTab === "payload" ? "bg-white text-[#00979D]" : "hover:text-slate-800"
                }`}
              >
                standard_vitals.json
              </button>
              <button
                onClick={() => setActiveTab("firmware")}
                className={`px-4 py-2.5 font-bold transition-all border-r border-slate-200 ${
                  activeTab === "firmware" ? "bg-white text-[#00979D]" : "hover:text-slate-800"
                }`}
              >
                sensor_driver.ino
              </button>
            </div>
            
            <div className="p-4 overflow-auto max-h-[300px] font-mono text-[11px] text-slate-700 bg-white">
              <pre className="whitespace-pre-wrap">{codeSnippets[activeTab]}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Feature Highlights */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image Card */}
            <div className="lg:col-span-5 border border-slate-200 rounded-sm overflow-hidden bg-white p-6 shadow-sm flex flex-col justify-center items-center">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-4 block self-start">
                MIDDLEWARE PROTOCOL DESIGN
              </span>
              <img 
                src="/images/BioBridge_logo_mark_2K_202607021847.jpeg" 
                alt="BioBridge System Design Logo Mark" 
                className="w-full max-w-[280px] h-auto object-contain rounded-sm"
              />
            </div>

            {/* Right Core Features */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="font-mono text-xs font-bold text-[#00979D] uppercase tracking-wider">
                Key Objectives
              </span>
              <h2 className="text-2xl font-bold text-slate-900">
                Designed for Clinical Edge Deployments
              </h2>
              
              <div className="flex flex-col gap-4 text-slate-650 leading-relaxed text-sm">
                <div className="flex gap-4 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00979D] mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Hardware Abstraction</h4>
                    <p className="text-xs text-slate-550 mt-0.5">
                      Decouples specific sensor pinouts and transmission rates. Consuming servers receive verified JSON schemas rather than custom bit-packed streams.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00979D] mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Packet Integrity</h4>
                    <p className="text-xs text-slate-550 mt-0.5">
                      Validates high and low thresholds of vital records (BPM and SpO2) directly on the middleware edge, flagging bad quality or corrupted signals.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00979D] mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Outage Resilience</h4>
                    <p className="text-xs text-slate-550 mt-0.5">
                      Maintains a local buffer cache to queue data when clinical internet connection is down, syncing back once connection returns.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Menu to separate pages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-bold text-[#00979D]">PROJECT STRUCTURE</span>
            <h2 className="text-2xl font-bold text-slate-900">Explore the Documentation</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Box 1: The Problem */}
            <Link 
              href="/problem" 
              className="border border-slate-200 p-6 rounded-sm bg-white hover:border-[#00979D] transition-colors flex flex-col gap-4 shadow-sm group"
            >
              <span className="font-mono text-[10px] font-bold text-slate-400 group-hover:text-[#00979D] transition-colors">01. CHALLENGE</span>
              <h3 className="font-bold text-base text-slate-900">The Problem</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Biomedical sensor integration fragmentation in low-resource settings and why it limits digital health platforms.
              </p>
              <span className="text-xs font-mono font-bold text-[#00979D] mt-auto">Read analysis →</span>
            </Link>

            {/* Box 2: How It Works */}
            <Link 
              href="/architecture" 
              className="border border-slate-200 p-6 rounded-sm bg-white hover:border-[#00979D] transition-colors flex flex-col gap-4 shadow-sm group"
            >
              <span className="font-mono text-[10px] font-bold text-slate-400 group-hover:text-[#00979D] transition-colors">02. PIPELINE</span>
              <h3 className="font-bold text-base text-slate-900">How It Works</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                The three-tier framework (ESP32 node, middleware server, API) and the physical wiring protocol specs.
              </p>
              <span className="text-xs font-mono font-bold text-[#00979D] mt-auto">View schema →</span>
            </Link>

            {/* Box 3: Case Study */}
            <Link 
              href="/case-study" 
              className="border border-slate-200 p-6 rounded-sm bg-white hover:border-[#00979D] transition-colors flex flex-col gap-4 shadow-sm group"
            >
              <span className="font-mono text-[10px] font-bold text-slate-400 group-hover:text-[#00979D] transition-colors">03. EVALUATION</span>
              <h3 className="font-bold text-base text-slate-900">Pilot Case Study</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Field trial specs with Smartcare Africa Foundation in Tanzania using the MAX30102 pulse oximeter.
              </p>
              <span className="text-xs font-mono font-bold text-[#00979D] mt-auto">View pilot →</span>
            </Link>

            {/* Box 4: Roadmap */}
            <Link 
              href="/roadmap" 
              className="border border-slate-200 p-6 rounded-sm bg-white hover:border-[#00979D] transition-colors flex flex-col gap-4 shadow-sm group"
            >
              <span className="font-mono text-[10px] font-bold text-slate-400 group-hover:text-[#00979D] transition-colors">04. TIMELINE</span>
              <h3 className="font-bold text-base text-slate-900">Roadmap & Source</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Standardization timeline, current active development phase, and open-source GitHub code contribution info.
              </p>
              <span className="text-xs font-mono font-bold text-[#00979D] mt-auto">Explore roadmap →</span>
            </Link>

          </div>
        </div>
      </section>
    </div>
  );
}
