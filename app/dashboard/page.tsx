"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

// Types
interface VitalsReading {
  heart_rate_bpm: number;
  spo2_percent: number;
  timestamp: string;
}

interface Patient {
  id: string;
  name: string; // Anonymized initials + ID
  age: number;
  condition: string;
  status: "stable" | "warning" | "critical";
  history: VitalsReading[];
}

interface AlertLog {
  id: string;
  patientId: string;
  patientName: string;
  metric: "Heart Rate" | "SpO2";
  value: number;
  type: "warning" | "critical";
  message: string;
  timestamp: string;
}

// Initial Simulated Data
const INITIAL_PATIENTS: Patient[] = [
  {
    id: "sha-anon-092",
    name: "Patient P.M. (092)",
    age: 45,
    condition: "Post-Operative Recovery",
    status: "stable",
    history: [
      { heart_rate_bpm: 72, spo2_percent: 98, timestamp: "18:25" },
      { heart_rate_bpm: 74, spo2_percent: 97, timestamp: "18:26" },
      { heart_rate_bpm: 71, spo2_percent: 98, timestamp: "18:27" },
      { heart_rate_bpm: 73, spo2_percent: 98, timestamp: "18:28" },
      { heart_rate_bpm: 75, spo2_percent: 97, timestamp: "18:29" },
    ],
  },
  {
    id: "sha-anon-114",
    name: "Patient K.J. (114)",
    age: 62,
    condition: "Chronic Hypertension",
    status: "warning",
    history: [
      { heart_rate_bpm: 88, spo2_percent: 96, timestamp: "18:25" },
      { heart_rate_bpm: 91, spo2_percent: 95, timestamp: "18:26" },
      { heart_rate_bpm: 95, spo2_percent: 94, timestamp: "18:27" },
      { heart_rate_bpm: 98, spo2_percent: 95, timestamp: "18:28" },
      { heart_rate_bpm: 102, spo2_percent: 95, timestamp: "18:29" },
    ],
  },
  {
    id: "sha-anon-381",
    name: "Patient F.A. (381)",
    age: 58,
    condition: "Respiratory Insufficiency",
    status: "critical",
    history: [
      { heart_rate_bpm: 82, spo2_percent: 92, timestamp: "18:25" },
      { heart_rate_bpm: 84, spo2_percent: 91, timestamp: "18:26" },
      { heart_rate_bpm: 85, spo2_percent: 90, timestamp: "18:27" },
      { heart_rate_bpm: 89, spo2_percent: 89, timestamp: "18:28" },
      { heart_rate_bpm: 92, spo2_percent: 88, timestamp: "18:29" },
    ],
  },
];

export default function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState<string>("sha-anon-092");
  const [alerts, setAlerts] = useState<AlertLog[]>([
    {
      id: "alert-1",
      patientId: "sha-anon-381",
      patientName: "Patient F.A. (381)",
      metric: "SpO2",
      value: 88,
      type: "critical",
      message: "Blood oxygen saturation dropped below clinical threshold (<90%)",
      timestamp: "18:29:12",
    },
    {
      id: "alert-2",
      patientId: "sha-anon-114",
      patientName: "Patient K.J. (114)",
      metric: "Heart Rate",
      value: 102,
      type: "warning",
      message: "Mild tachycardia detected (Heart Rate > 100 bpm)",
      timestamp: "18:29:05",
    },
  ]);

  // Simulation controls
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [simulationMode, setSimulationMode] = useState<"normal" | "fluctuating" | "emergency">("normal");
  const [connectionStatus, setConnectionStatus] = useState<"connected" | "connecting" | "disconnected">("connected");
  const [lastReceivedJson, setLastReceivedJson] = useState<string>("");

  const selectedPatient = patients.find((p) => p.id === selectedPatientId) || patients[0];

  // Simulation loop
  useEffect(() => {
    if (!isStreaming || connectionStatus !== "connected") return;

    const interval = setInterval(() => {
      setPatients((prevPatients) =>
        prevPatients.map((patient) => {
          // Generate new readings based on current patient profile and simulation mode
          let baseHR = 75;
          let baseSpO2 = 98;

          if (patient.id === "sha-anon-092") {
            // Stable recovery
            baseHR = 72 + Math.floor(Math.sin(Date.now() / 10000) * 3) + Math.floor(Math.random() * 2);
            baseSpO2 = 97 + Math.floor(Math.random() * 2);
          } else if (patient.id === "sha-anon-114") {
            // Hypertension / Elevated heart rate
            baseHR = 95 + Math.floor(Math.sin(Date.now() / 8000) * 8) + Math.floor(Math.random() * 3);
            baseSpO2 = 95 + Math.floor(Math.sin(Date.now() / 20000) * 2) + Math.floor(Math.random() * 2);
          } else if (patient.id === "sha-anon-381") {
            // Respiratory distress
            baseHR = 85 + Math.floor(Math.sin(Date.now() / 6000) * 10) + Math.floor(Math.random() * 4);
            baseSpO2 = 90 - Math.floor(Math.sin(Date.now() / 15000) * 3) - Math.floor(Math.random() * 2);
          }

          // Override based on simulation controls for the SELECTED patient
          if (patient.id === selectedPatientId) {
            if (simulationMode === "fluctuating") {
              baseHR += Math.floor(Math.sin(Date.now() / 5000) * 12);
              baseSpO2 = Math.max(90, baseSpO2 - 3);
            } else if (simulationMode === "emergency") {
              baseHR = 110 + Math.floor(Math.random() * 10);
              baseSpO2 = 86 - Math.floor(Math.random() * 3);
            }
          }

          // Bound SpO2 to realistic values
          const finalSpO2 = Math.min(100, Math.max(70, baseSpO2));
          const finalHR = Math.min(200, Math.max(40, baseHR));

          const timeString = new Date().toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          });

          const newReading: VitalsReading = {
            heart_rate_bpm: finalHR,
            spo2_percent: finalSpO2,
            timestamp: timeString.substring(0, 5),
          };

          // Update status based on metrics
          let status: "stable" | "warning" | "critical" = "stable";
          if (finalSpO2 < 90 || finalHR > 120 || finalHR < 50) {
            status = "critical";
          } else if (finalSpO2 < 95 || finalHR > 100 || finalHR < 60) {
            status = "warning";
          }

          // Generate alert log if newly critical/warning
          const alertMessage = checkAndCreateAlert(patient.id, patient.name, finalHR, finalSpO2, timeString);
          if (alertMessage) {
            setAlerts((prev) => [alertMessage, ...prev.slice(0, 19)]); // keep last 20
          }

          // Update patient state
          return {
            ...patient,
            status,
            history: [...patient.history.slice(-14), newReading], // Keep last 15 items
          };
        })
      );

      // Update mock raw JSON middleware packet
      const simulatedJson = JSON.stringify(
        {
          device_id: "esp32-001",
          patient_id: selectedPatient.id,
          timestamp: new Date().toISOString(),
          readings: {
            heart_rate_bpm: selectedPatient.history[selectedPatient.history.length - 1]?.heart_rate_bpm || 72,
            spo2_percent: selectedPatient.history[selectedPatient.history.length - 1]?.spo2_percent || 98,
          },
          signal_quality: selectedPatient.history[selectedPatient.history.length - 1]?.spo2_percent > 95 ? "good" : "acceptable",
        },
        null,
        2
      );
      setLastReceivedJson(simulatedJson);

    }, 3000);

    return () => clearInterval(interval);
  }, [isStreaming, connectionStatus, selectedPatientId, simulationMode, selectedPatient]);

  const checkAndCreateAlert = (
    patientId: string,
    patientName: string,
    hr: number,
    spo2: number,
    time: string
  ): AlertLog | null => {
    if (spo2 < 90) {
      return {
        id: `alert-${Date.now()}`,
        patientId,
        patientName,
        metric: "SpO2",
        value: spo2,
        type: "critical",
        message: `Desaturation emergency detected: ${spo2}% SpO2. Support required.`,
        timestamp: time,
      };
    }
    if (hr > 115) {
      return {
        id: `alert-${Date.now()}`,
        patientId,
        patientName,
        metric: "Heart Rate",
        value: hr,
        type: "critical",
        message: `Severe tachycardia detected: ${hr} BPM.`,
        timestamp: time,
      };
    }
    if (spo2 < 95 && Math.random() < 0.15) {
      return {
        id: `alert-${Date.now()}`,
        patientId,
        patientName,
        metric: "SpO2",
        value: spo2,
        type: "warning",
        message: `Mild hypoxia: ${spo2}% SpO2. Monitor patient closely.`,
        timestamp: time,
      };
    }
    return null;
  };

  // Trigger manual simulation of connecting
  const triggerReconnect = () => {
    setConnectionStatus("connecting");
    setTimeout(() => {
      setConnectionStatus("connected");
    }, 1500);
  };

  // Helper for status styling
  const getStatusStyle = (status: "stable" | "warning" | "critical") => {
    switch (status) {
      case "critical":
        return {
          bg: "bg-rose-50 dark:bg-rose-950/20",
          border: "border-rose-200 dark:border-rose-800/40",
          text: "text-rose-700 dark:text-rose-400",
          badge: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
          indicator: "bg-rose-600 dark:bg-rose-500",
        };
      case "warning":
        return {
          bg: "bg-amber-50 dark:bg-amber-950/20",
          border: "border-amber-200 dark:border-amber-800/40",
          text: "text-amber-700 dark:text-amber-400",
          badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
          indicator: "bg-amber-500",
        };
      default:
        return {
          bg: "bg-emerald-50 dark:bg-emerald-950/10",
          border: "border-emerald-200 dark:border-emerald-900/30",
          text: "text-emerald-700 dark:text-emerald-400",
          badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
          indicator: "bg-emerald-600 dark:bg-emerald-500",
        };
    }
  };

  // Calculate SVG Chart paths
  const chartWidth = 500;
  const chartHeight = 150;
  const padding = 20;

  const getChartPoints = (data: VitalsReading[], key: "heart_rate_bpm" | "spo2_percent", minVal: number, maxVal: number) => {
    if (data.length === 0) return "";
    const xStep = (chartWidth - padding * 2) / Math.max(1, data.length - 1);
    
    return data
      .map((val, idx) => {
        const x = padding + idx * xStep;
        const normalizedVal = (val[key] - minVal) / (maxVal - minVal);
        const y = chartHeight - padding - normalizedVal * (chartHeight - padding * 2);
        return `${x},${y}`;
      })
      .join(" ");
  };

  const hrPoints = getChartPoints(selectedPatient.history, "heart_rate_bpm", 40, 140);
  const spo2Points = getChartPoints(selectedPatient.history, "spo2_percent", 70, 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col transition-colors duration-200">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Link href="/" className="text-xs hover:underline text-slate-500 dark:text-slate-400 mr-2 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Project Website
            </Link>
            <span className="h-6 w-1 bg-teal-600 dark:bg-teal-500 rounded-full"></span>
            <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
              BioBridge Middleware
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-medium bg-slate-50 dark:bg-slate-900">
              Pilot Dashboard
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Smartcare Africa Foundation • Patient Vitals Monitoring Interface
          </p>
        </div>

        {/* Middleware Uptime & System Connection Status */}
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded bg-slate-50 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">Middleware API:</span>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">Online (100% Uptime)</span>
            </div>
          </div>

          <div className="flex items-center gap-2 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded bg-slate-50 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">Active Sensor Node:</span>
            {connectionStatus === "connected" && (
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-teal-500"></span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">esp32-001</span>
              </div>
            )}
            {connectionStatus === "connecting" && (
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping"></span>
                <span className="font-semibold text-slate-600 dark:text-slate-400">Negotiating...</span>
              </div>
            )}
            {connectionStatus === "disconnected" && (
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-400"></span>
                <span className="font-semibold text-slate-500">Offline</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl w-full mx-auto">
        
        {/* Left Column: Patients List */}
        <section className="lg:col-span-4 flex flex-col gap-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-sm font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              Monitored Cohort
            </h2>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              3 Patients
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {patients.map((patient) => {
              const styles = getStatusStyle(patient.status);
              const isSelected = patient.id === selectedPatientId;
              const lastHR = patient.history[patient.history.length - 1]?.heart_rate_bpm || 0;
              const lastSpO2 = patient.history[patient.history.length - 1]?.spo2_percent || 0;

              return (
                <button
                  key={patient.id}
                  onClick={() => setSelectedPatientId(patient.id)}
                  className={`w-full text-left p-4 rounded border transition-all duration-150 relative ${
                    isSelected
                      ? "border-teal-500 bg-white dark:bg-slate-900 shadow-sm"
                      : "border-slate-200 bg-slate-100 hover:border-slate-300 dark:border-slate-800/80 dark:bg-slate-900/40 dark:hover:border-slate-700"
                  }`}
                >
                  {isSelected && (
                    <span className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500 rounded-l"></span>
                  )}

                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-slate-800 dark:text-slate-200">
                        {patient.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Age {patient.age} • {patient.condition}
                      </p>
                    </div>
                    <span className={`text-[10px] uppercase font-bold tracking-wide px-2 py-0.5 rounded ${styles.badge}`}>
                      {patient.status}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-4 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                      <svg className="w-4 h-4 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                        {lastHR > 0 ? `${lastHR} BPM` : "--"}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                      <svg className="w-4 h-4 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                      <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                        {lastSpO2 > 0 ? `${lastSpO2}% SpO2` : "--"}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Simulation Panel */}
          <div className="mt-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 rounded flex flex-col gap-4">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Telemetry Simulation Controls
              </h3>
              <p className="text-[11px] text-slate-500 mt-1">
                Configure patient simulator profiles to test how the middleware translates raw parameters.
              </p>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400">Simulator Status:</span>
              <button
                onClick={() => setIsStreaming(!isStreaming)}
                className={`px-3 py-1 rounded text-xs font-semibold ${
                  isStreaming
                    ? "bg-slate-200 hover:bg-slate-300 text-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200"
                    : "bg-teal-600 hover:bg-teal-700 text-white"
                }`}
              >
                {isStreaming ? "Pause Simulation" : "Resume Simulation"}
              </button>
            </div>

            <div className="flex flex-col gap-1.5 text-xs">
              <span className="text-slate-600 dark:text-slate-400">Hardware Bridge Link:</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setConnectionStatus("connected")}
                  className={`py-1 rounded text-[11px] font-medium border ${
                    connectionStatus === "connected"
                      ? "border-teal-500 bg-teal-500/10 text-teal-700 dark:text-teal-400"
                      : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  Connected
                </button>
                <button
                  onClick={triggerReconnect}
                  className={`py-1 rounded text-[11px] font-medium border ${
                    connectionStatus === "connecting"
                      ? "border-amber-500 bg-amber-500/10 text-amber-600"
                      : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  Negotiate
                </button>
                <button
                  onClick={() => setConnectionStatus("disconnected")}
                  className={`py-1 rounded text-[11px] font-medium border ${
                    connectionStatus === "disconnected"
                      ? "border-slate-500 bg-slate-500/10 text-slate-600 dark:text-slate-400"
                      : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  Disconnect
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-xs">
              <span className="text-slate-600 dark:text-slate-400">Simulate Vital Condition (for active selection):</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setSimulationMode("normal")}
                  className={`py-1 rounded text-[11px] font-medium border ${
                    simulationMode === "normal"
                      ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  Baseline
                </button>
                <button
                  onClick={() => setSimulationMode("fluctuating")}
                  className={`py-1 rounded text-[11px] font-medium border ${
                    simulationMode === "fluctuating"
                      ? "border-amber-500 bg-amber-500/10 text-amber-600"
                      : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  Fluctuation
                </button>
                <button
                  onClick={() => setSimulationMode("emergency")}
                  className={`py-1 rounded text-[11px] font-medium border ${
                    simulationMode === "emergency"
                      ? "border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-400"
                      : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  Hypoxia
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Center & Right Column: Detail View, Live charts, telemetry logs */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          
          <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-mono uppercase bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded">
                  {selectedPatient.id}
                </span>
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-1">
                  {selectedPatient.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Diagnosis: {selectedPatient.condition} • Monitored continuously over ESP32 middleware
                </p>
              </div>

              <div className="mt-2 md:mt-0 flex items-center gap-2">
                <span className="text-xs text-slate-500">Risk Assessment:</span>
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${getStatusStyle(selectedPatient.status).badge}`}>
                  {selectedPatient.status}
                </span>
              </div>
            </div>

            {/* Current Real-Time Values */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6">
              
              {/* Heart Rate Display */}
              <div className="flex flex-col border border-slate-100 dark:border-slate-800/60 p-4 rounded bg-slate-50 dark:bg-slate-900/40">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold uppercase tracking-wider text-[10px]">Heart Rate</span>
                  <span className="text-slate-400 font-mono">Normal: 60-100 bpm</span>
                </div>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-4xl font-extrabold font-mono tracking-tight text-slate-800 dark:text-slate-50">
                    {selectedPatient.history[selectedPatient.history.length - 1]?.heart_rate_bpm || "--"}
                  </span>
                  <span className="text-sm font-semibold text-slate-500">BPM</span>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                  <svg
                    className={`w-4 h-4 text-rose-500 ${isStreaming && connectionStatus === "connected" ? "animate-pulse" : ""}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                  <span>Sensor signal: OK</span>
                </div>
              </div>

              {/* SpO2 Display */}
              <div className="flex flex-col border border-slate-100 dark:border-slate-800/60 p-4 rounded bg-slate-50 dark:bg-slate-900/40">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold uppercase tracking-wider text-[10px]">Pulse Oximetry</span>
                  <span className="text-slate-400 font-mono">Normal: &gt;95%</span>
                </div>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-4xl font-extrabold font-mono tracking-tight text-slate-800 dark:text-slate-50">
                    {selectedPatient.history[selectedPatient.history.length - 1]?.spo2_percent || "--"}
                  </span>
                  <span className="text-sm font-semibold text-slate-500">% SpO2</span>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                  <svg className="w-4 h-4 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Saturation index: {selectedPatient.history[selectedPatient.history.length - 1]?.spo2_percent < 90 ? "Critical" : "Stable"}</span>
                </div>
              </div>

            </div>

            {/* Charts View */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
                Historical Telemetry (Last 15 readings)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Heart Rate SVG Chart */}
                <div className="border border-slate-100 dark:border-slate-800/60 rounded bg-slate-50 dark:bg-slate-900/40 p-4">
                  <span className="text-[11px] font-bold text-slate-400">Heart Rate Trend (BPM)</span>
                  <div className="mt-2 relative h-40">
                    {connectionStatus === "connected" && selectedPatient.history.length > 1 ? (
                      <svg className="w-full h-full" viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
                        <line x1="0" y1={padding} x2={chartWidth} y2={padding} stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="3" className="dark:stroke-slate-800" />
                        <line x1="0" y1={chartHeight - padding} x2={chartWidth} y2={chartHeight - padding} stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="3" className="dark:stroke-slate-800" />
                        <polyline
                          fill="none"
                          stroke="#e11d48"
                          strokeWidth="2.5"
                          points={hrPoints}
                        />
                      </svg>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400">
                        {connectionStatus !== "connected" ? "Node disconnected" : "Awaiting telemetry data..."}
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-400 font-mono mt-1">
                    <span>40 BPM</span>
                    <span>140 BPM</span>
                  </div>
                </div>

                {/* SpO2 SVG Chart */}
                <div className="border border-slate-100 dark:border-slate-800/60 rounded bg-slate-50 dark:bg-slate-900/40 p-4">
                  <span className="text-[11px] font-bold text-slate-400">Pulse Oximetry Trend (% SpO2)</span>
                  <div className="mt-2 relative h-40">
                    {connectionStatus === "connected" && selectedPatient.history.length > 1 ? (
                      <svg className="w-full h-full" viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
                        <line x1="0" y1={padding} x2={chartWidth} y2={padding} stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="3" className="dark:stroke-slate-800" />
                        <line x1="0" y1={chartHeight - padding} x2={chartWidth} y2={chartHeight - padding} stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="3" className="dark:stroke-slate-800" />
                        <polyline
                          fill="none"
                          stroke="#0284c7"
                          strokeWidth="2.5"
                          points={spo2Points}
                        />
                      </svg>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400">
                        {connectionStatus !== "connected" ? "Node disconnected" : "Awaiting telemetry data..."}
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-400 font-mono mt-1">
                    <span>70%</span>
                    <span>100%</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Lower Grid: Middleware Logger / Alert Log */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Raw JSON Middleware Buffer Output */}
            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded p-4 flex flex-col h-72">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Raw Middleware Stream
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  JSON Packet
                </span>
              </div>
              <div className="flex-1 overflow-auto bg-slate-50 dark:bg-slate-950 p-3 rounded mt-3 border border-slate-100 dark:border-slate-900 font-mono text-xs text-slate-700 dark:text-slate-350">
                {connectionStatus === "connected" && lastReceivedJson ? (
                  <pre className="whitespace-pre-wrap">{lastReceivedJson}</pre>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400 text-xs">
                    {connectionStatus === "connecting"
                      ? "Awaiting response handshake..."
                      : "Stream offline. Check sensor connection."}
                  </div>
                )}
              </div>
            </div>

            {/* Clinical Alert Log */}
            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded p-4 flex flex-col h-72">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Clinical Alert History
                </span>
                <button
                  onClick={() => setAlerts([])}
                  className="text-[10px] font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 uppercase"
                >
                  Clear log
                </button>
              </div>

              <div className="flex-1 overflow-y-auto mt-3 flex flex-col gap-2 pr-1">
                {alerts.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-slate-400 text-xs">
                    No active warnings. System running normally.
                  </div>
                ) : (
                  alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-2.5 rounded border text-xs flex gap-2 justify-between items-start ${
                        alert.type === "critical"
                          ? "bg-rose-50 border-rose-100 text-rose-800 dark:bg-rose-950/20 dark:border-rose-900/30 dark:text-rose-300"
                          : "bg-amber-50 border-amber-100 text-amber-800 dark:bg-amber-950/20 dark:border-amber-900/30 dark:text-amber-300"
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="font-bold tracking-tight">{alert.patientName}</span>
                        <span className="mt-0.5 text-slate-600 dark:text-slate-400 font-medium">
                          {alert.message}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-slate-400 shrink-0">
                        {alert.timestamp}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-4 mt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-2">
        <span>© 2026 Smartcare Africa Foundation. All rights reserved.</span>
        <div className="flex gap-4">
          <Link href="/" className="hover:underline">
            Project Home
          </Link>
          <span className="text-slate-300 dark:text-slate-800">|</span>
          <span>Version 1.0.0-Pilot</span>
        </div>
      </footer>
    </div>
  );
}
