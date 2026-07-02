"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

type DocSection = "start" | "wiring" | "schema" | "gateway";

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState<DocSection>("start");
  
  // Pinout state
  const [selectedPin, setSelectedPin] = useState<string | null>(null);

  // CLI Simulator state
  const [cliLogs, setCliLogs] = useState<string[]>([]);
  const [cliRunning, setCliRunning] = useState<boolean>(false);
  const [cliLoading, setCliLoading] = useState<boolean>(false);
  const cliEndRef = useRef<HTMLDivElement>(null);

  // Handle CLI launch simulation
  const startCliSimulation = () => {
    if (cliRunning || cliLoading) return;
    setCliLoading(true);
    setCliLogs(["$ biobridge-gateway --config ./config.yaml --verbose"]);
    
    const steps = [
      { text: "[INFO] Loading configuration schema from config.yaml...", delay: 600 },
      { text: "[INFO] Initializing SQLite local buffer cache at database.db...", delay: 1200 },
      { text: "[OK] Local database active (0 cached packets found).", delay: 1500 },
      { text: "[INFO] Generating client certificate from mTLS secrets...", delay: 2200 },
      { text: "[INFO] Launching mTLS daemon receiver on port 8080...", delay: 2800 },
      { text: "[OK] Server listening for ESP32 streams at http://localhost:8080/v1/telemetry", delay: 3200 },
      { text: "[INFO] Searching for node signals...", delay: 4000 },
      { text: "[NODE-01] Received signal from device-id: esp32-kagera-001 (Signal: 94dB)", delay: 5200 },
      { text: "[NODE-01] Handshake successful. Stream verified via SSL client key.", delay: 5800 },
      { text: "[DATA-FLOW] Packet [001] -> BPM: 74 | SpO2: 98% | status: VALID", delay: 6500 },
      { text: "[DATA-FLOW] Packet [002] -> BPM: 75 | SpO2: 98% | status: VALID", delay: 7500 },
      { text: "[WARN] Wi-Fi connection jitter detected (Packet [003] saved to local cache)", delay: 8500 },
      { text: "[INFO] Re-established network. Syncing cached data to MUHAS server...", delay: 9800 },
      { text: "[OK] Sync complete. 1 cached packet flushed.", delay: 10400 }
    ];

    steps.forEach((step) => {
      setTimeout(() => {
        setCliLogs((prev) => [...prev, step.text]);
        if (step.text.includes("flushed")) {
          setCliRunning(true);
          setCliLoading(false);
        }
      }, step.delay);
    });
  };

  // Scroll CLI logs to bottom
  useEffect(() => {
    cliEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [cliLogs]);

  // Pin Details dictionary
  const pinDetails: Record<string, { label: string; details: string; color: string }> = {
    VCC: {
      label: "3.3V Power Line",
      details: "Powers the MAX30102 sensor. Connect directly to the 3.3V pin on the ESP32 (do NOT use 5V to avoid burning the sensor IC).",
      color: "bg-red-500"
    },
    GND: {
      label: "Ground Return",
      details: "Reference ground. Connect to any GND pin on the ESP32 to establish a shared reference potential.",
      color: "bg-slate-700"
    },
    SDA: {
      label: "I2C Serial Data",
      details: "Transmits raw biometric waveforms. Connects to GPIO 21 on the standard ESP32 (requires a 4.7kΩ pull-up resistor if not integrated).",
      color: "bg-amber-500"
    },
    SCL: {
      label: "I2C Serial Clock",
      details: "Clock synchronization signal. Connects to GPIO 22 on the ESP32 to coordinate bus transmissions.",
      color: "bg-blue-500"
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col gap-10">
      
      {/* Header */}
      <div className="flex flex-col gap-3 pb-6 border-b border-slate-200">
        <span className="font-mono text-xs font-bold text-[#00979D] uppercase tracking-wider">
          DEVELOPER API & TECHNICAL REFERENCE
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          System Integration Guide
        </h1>
        <p className="text-sm text-slate-550 leading-relaxed max-w-xl">
          Everything required to build, wire, configure, and launch BioBridge nodes and edge gateways.
        </p>
      </div>

      {/* Main Container: Sidebar + Doc Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Sidebar Navigation */}
        <div className="lg:col-span-3 flex flex-col gap-1 border-r border-slate-200 pr-6">
          <button
            onClick={() => setActiveSection("start")}
            className={`text-left px-4 py-3 rounded-sm font-mono text-xs font-bold transition-all border ${
              activeSection === "start"
                ? "bg-[#00979D]/5 border-[#00979D] text-[#00979D]"
                : "border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            01. Getting Started
          </button>
          <button
            onClick={() => setActiveSection("wiring")}
            className={`text-left px-4 py-3 rounded-sm font-mono text-xs font-bold transition-all border ${
              activeSection === "wiring"
                ? "bg-[#00979D]/5 border-[#00979D] text-[#00979D]"
                : "border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            02. Hardware Pinout
          </button>
          <button
            onClick={() => setActiveSection("schema")}
            className={`text-left px-4 py-3 rounded-sm font-mono text-xs font-bold transition-all border ${
              activeSection === "schema"
                ? "bg-[#00979D]/5 border-[#00979D] text-[#00979D]"
                : "border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            03. Schema Specifications
          </button>
          <button
            onClick={() => setActiveSection("gateway")}
            className={`text-left px-4 py-3 rounded-sm font-mono text-xs font-bold transition-all border ${
              activeSection === "gateway"
                ? "bg-[#00979D]/5 border-[#00979D] text-[#00979D]"
                : "border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            04. Gateway Daemon Sim
          </button>
        </div>

        {/* Right Section Content Panel */}
        <div className="lg:col-span-9 flex flex-col gap-8 min-h-[500px]">
          
          {/* Section 01: Getting Started */}
          {activeSection === "start" && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-slate-900">01. Getting Started</h2>
              <p className="text-sm text-slate-650 leading-relaxed">
                BioBridge consists of two primary code components: the <strong>Microcontroller Client Driver</strong> (which runs on the physical patient monitoring nodes) and the <strong>Edge Gateway Daemon</strong> (which runs locally in rural clinics to capture streams).
              </p>
              
              <div className="border border-slate-200 rounded-sm p-5 bg-slate-50 flex flex-col gap-3">
                <span className="font-mono text-[10px] font-bold text-slate-400">PREREQUISITES</span>
                <ul className="list-disc list-inside text-xs text-slate-600 flex flex-col gap-2 leading-relaxed">
                  <li>ESP32 Node Microcontroller (standard devkit v1)</li>
                  <li>MAX30102 pulse oximetry sensor module breakout board</li>
                  <li>Local edge PC running Linux/OSX/Windows (to run the gateway)</li>
                  <li>Arduino IDE or PlatformIO installed</li>
                </ul>
              </div>

              <h3 className="font-bold text-base text-slate-900 mt-2">Installation Overview</h3>
              <p className="text-sm text-slate-650 leading-relaxed">
                1. Clone the BioBridge repository containing the client firmware and the gateway server:
              </p>
              <div className="bg-slate-900 text-slate-100 p-4 rounded-sm font-mono text-xs overflow-x-auto shadow-inner border border-slate-950">
                <span>git clone https://github.com/biobridge-project/middleware.git</span>
              </div>
              <p className="text-sm text-slate-650 leading-relaxed">
                2. Install the Gateway Daemon CLI tools globally using npm:
              </p>
              <div className="bg-slate-900 text-slate-100 p-4 rounded-sm font-mono text-xs overflow-x-auto shadow-inner border border-slate-950">
                <span>npm install -g @biobridge/gateway-daemon</span>
              </div>
            </div>
          )}

          {/* Section 02: Hardware Pinout */}
          {activeSection === "wiring" && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-slate-900">02. Hardware Pinout</h2>
              <p className="text-sm text-slate-650 leading-relaxed">
                Wiring the biomedical pulse oximeter is simple. The MAX30102 uses an <strong>I2C Serial Bus</strong> requiring only four wires connected directly to the ESP32. Click on the pins below to see details.
              </p>

              {/* Pinout Visual Canvas */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-2">
                
                {/* SVG Wiring Guide */}
                <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-sm p-6 flex flex-col items-center shadow-sm relative">
                  <span className="text-[9px] font-mono text-slate-400 absolute top-3 left-3 uppercase">Interactive Wiring Map</span>
                  
                  {/* Schematic Vector */}
                  <svg className="w-full max-w-[280px] h-auto my-4" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* ESP32 Block */}
                    <rect x="20" y="20" width="100" height="160" rx="3" fill="#FFFFFF" stroke="#CCCCCC" strokeWidth="2" />
                    <rect x="25" y="25" width="90" height="15" fill="#333333" rx="1" />
                    <text x="70" y="35" fill="#FFFFFF" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">ESP32 SoC</text>
                    
                    {/* ESP32 Pins */}
                    <circle cx="120" cy="60" r="4" fill="#00979D" className="cursor-pointer hover:scale-125 transition-transform" onClick={() => setSelectedPin("VCC")} />
                    <circle cx="120" cy="85" r="4" fill="#334155" className="cursor-pointer hover:scale-125 transition-transform" onClick={() => setSelectedPin("GND")} />
                    <circle cx="120" cy="110" r="4" fill="#D97706" className="cursor-pointer hover:scale-125 transition-transform" onClick={() => setSelectedPin("SDA")} />
                    <circle cx="120" cy="135" r="4" fill="#2563EB" className="cursor-pointer hover:scale-125 transition-transform" onClick={() => setSelectedPin("SCL")} />
                    
                    {/* Wires */}
                    <path d="M120 60 L 200 60" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 3" />
                    <path d="M120 85 L 200 85" stroke="#334155" strokeWidth="2" />
                    <path d="M120 110 L 200 110" stroke="#F59E0B" strokeWidth="2" />
                    <path d="M120 135 L 200 135" stroke="#3B82F6" strokeWidth="2" />

                    {/* Sensor Block */}
                    <rect x="200" y="40" width="100" height="120" rx="3" fill="#FFFFFF" stroke="#00979D" strokeWidth="2" />
                    <rect x="220" y="80" width="60" height="40" fill="#E0F2F1" rx="2" />
                    <text x="250" y="105" fill="#00979D" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">MAX30102</text>
                    
                    {/* Sensor Pins */}
                    <circle cx="200" cy="60" r="4" fill="#EF4444" className="cursor-pointer hover:scale-125 transition-transform" onClick={() => setSelectedPin("VCC")} />
                    <text x="190" y="63" fill="#999" fontSize="7" fontFamily="monospace" textAnchor="end">VCC</text>
                    <circle cx="200" cy="85" r="4" fill="#334155" className="cursor-pointer hover:scale-125 transition-transform" onClick={() => setSelectedPin("GND")} />
                    <text x="190" y="88" fill="#999" fontSize="7" fontFamily="monospace" textAnchor="end">GND</text>
                    <circle cx="200" cy="110" r="4" fill="#F59E0B" className="cursor-pointer hover:scale-125 transition-transform" onClick={() => setSelectedPin("SDA")} />
                    <text x="190" y="113" fill="#999" fontSize="7" fontFamily="monospace" textAnchor="end">SDA</text>
                    <circle cx="200" cy="135" r="4" fill="#3B82F6" className="cursor-pointer hover:scale-125 transition-transform" onClick={() => setSelectedPin("SCL")} />
                    <text x="190" y="138" fill="#999" fontSize="7" fontFamily="monospace" textAnchor="end">SCL</text>
                  </svg>
                </div>

                {/* Details Card */}
                <div className="md:col-span-5 flex flex-col justify-center h-full min-h-[180px]">
                  {selectedPin ? (
                    <div className="border border-slate-250 p-5 rounded-sm bg-white shadow-sm flex flex-col gap-3 animate-fadeIn">
                      <div className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${pinDetails[selectedPin].color}`}></span>
                        <h4 className="font-bold text-slate-900 text-sm">{pinDetails[selectedPin].label}</h4>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {pinDetails[selectedPin].details}
                      </p>
                      <button 
                        onClick={() => setSelectedPin(null)}
                        className="text-[10px] font-mono font-bold text-[#00979D] hover:underline self-start mt-2"
                      >
                        Clear Selection
                      </button>
                    </div>
                  ) : (
                    <div className="border border-dashed border-slate-300 p-6 rounded-sm flex flex-col items-center justify-center text-center text-slate-400">
                      <svg className="w-8 h-8 text-slate-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                      </svg>
                      <span className="text-xs font-mono font-medium">Click on any pin connector dot to view schematics.</span>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* Section 03: Schema Specifications */}
          {activeSection === "schema" && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-slate-900">03. Schema Specifications</h2>
              <p className="text-sm text-slate-650 leading-relaxed">
                BioBridge enforces strict validation schemas to guarantee biomedical accuracy. The JSON payload emitted by the edge gateway contains vital sensors, timestamp tags, and signal quality metrics.
              </p>

              <div className="border border-slate-200 rounded-sm bg-white p-5 shadow-sm flex flex-col gap-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">SCHEMA PARAMETERS</span>
                
                <div className="flex flex-col gap-3 font-mono text-xs text-slate-700">
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-slate-100 gap-1">
                    <span className="font-bold text-slate-900">device_id <span className="text-red-500">*</span></span>
                    <span className="text-slate-500">String - Unique identifier for the sending ESP32.</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-slate-100 gap-1">
                    <span className="font-bold text-slate-900">patient_id <span className="text-red-500">*</span></span>
                    <span className="text-slate-500">String - Anonymized cryptographic patient hash.</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-slate-100 gap-1">
                    <span className="font-bold text-slate-900">readings.heart_rate_bpm</span>
                    <span className="text-slate-500">Integer - Heart rate in beats per minute (Range: 30-220).</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-slate-100 gap-1">
                    <span className="font-bold text-slate-900">readings.spo2_percent</span>
                    <span className="text-slate-500">Integer - Oxygen saturation percentage (Range: 50-100).</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-slate-100 gap-1">
                    <span className="font-bold text-slate-900">signal_quality</span>
                    <span className="text-slate-500">Enum ["good", "noisy", "detached"] - Noise filter output.</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section 04: Gateway CLI Simulator */}
          {activeSection === "gateway" && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-slate-900">04. Gateway Daemon Simulator</h2>
              <p className="text-sm text-slate-650 leading-relaxed">
                The Edge Gateway Daemon buffers packet flows, handles TLS handshake handoff, and syncs caches. Run our interactive terminal simulator below to see the middleware boot sequence and data transmission.
              </p>

              {/* Console Container */}
              <div className="border border-slate-950 rounded-sm bg-slate-950 overflow-hidden shadow-lg flex flex-col font-mono text-[11px] h-[340px]">
                
                {/* Console Tab */}
                <div className="bg-slate-900 border-b border-slate-950 px-4 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                  </div>
                  <span className="text-slate-500 text-[10px]">bash - biobridge gateway simulator</span>
                  <div className="w-10"></div>
                </div>

                {/* Console Log Area */}
                <div className="p-4 flex-grow overflow-y-auto text-slate-300 flex flex-col gap-1.5 scrollbar-thin">
                  {cliLogs.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-2 text-center py-10">
                      <span className="text-[10px] tracking-widest text-slate-600">CLI DAEMON IDLE</span>
                      <span>Click the button below to start the local middleware server.</span>
                    </div>
                  ) : (
                    cliLogs.map((log, index) => (
                      <div 
                        key={index}
                        className={`leading-relaxed whitespace-pre-wrap ${
                          log.startsWith("$") ? "text-emerald-400 font-bold" :
                          log.includes("[OK]") ? "text-teal-400" :
                          log.includes("[WARN]") ? "text-amber-400" :
                          log.includes("[NODE-") ? "text-purple-300" : "text-slate-300"
                        }`}
                      >
                        {log}
                      </div>
                    ))
                  )}
                  {cliLoading && (
                    <div className="text-slate-500 animate-pulse mt-1 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></span>
                      <span>processing connection handshakes...</span>
                    </div>
                  )}
                  <div ref={cliEndRef}></div>
                </div>

                {/* Console Controls */}
                <div className="bg-slate-900 border-t border-slate-950 px-4 py-3 flex justify-between items-center">
                  <span className="text-[10px] text-slate-500">Gateway Status: {cliRunning ? "Online" : "Offline"}</span>
                  <button
                    disabled={cliRunning || cliLoading}
                    onClick={startCliSimulation}
                    className={`font-bold px-3 py-1.5 rounded-sm transition-all text-[10px] uppercase ${
                      cliRunning || cliLoading
                        ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                        : "bg-[#00979D] hover:bg-[#008184] text-white"
                    }`}
                  >
                    {cliRunning ? "Gateway Active" : cliLoading ? "Starting..." : "Launch Gateway Sim"}
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
