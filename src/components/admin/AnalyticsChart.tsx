"use client";

import React, { useState } from "react";
import { BarChart3 } from "lucide-react";

const LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const VISITORS = [130, 200, 185, 280, 340, 295, 325];
const PAGE_VIEWS = [80, 130, 105, 185, 230, 195, 235];
const Y_TICKS = [0, 100, 200, 300, 400];

function buildCoords(points: number[], width: number, height: number, maxVal: number) {
  const stepX = width / (points.length - 1);
  return points.map((val, idx) => ({
    x: Math.round(idx * stepX),
    y: Math.round(height - (val / maxVal) * (height - 14) - 7),
  }));
}

export default function AnalyticsChart() {
  const [period, setPeriod] = useState("month");
  const maxVal = 400;
  const width = 520;
  const height = 165;

  const vCoords = buildCoords(VISITORS, width, height, maxVal);
  const pCoords = buildCoords(PAGE_VIEWS, width, height, maxVal);

  const vPts = vCoords.map((c) => `${c.x},${c.y}`).join(" ");
  const pPts = pCoords.map((c) => `${c.x},${c.y}`).join(" ");
  const vArea = `0,${height} ${vPts} ${width},${height}`;
  const pArea = `0,${height} ${pPts} ${width},${height}`;

  return (
    <div className="rounded-2xl bg-[#0a142e]/85 backdrop-blur-md border border-blue-400/20 p-5 shadow-xl flex flex-col justify-between h-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-blue-400" />
          <h2 className="font-heading font-bold text-base text-white">
            Website Analytics
          </h2>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          aria-label="Analytics period"
          className="rounded-lg bg-[#112046] border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer"
        >
          <option value="month">This Month</option>
          <option value="week">This Week</option>
        </select>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-4 text-[11px] font-medium text-slate-300 mb-2">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]" />
          Visitors
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
          Page Views
        </span>
      </div>

      {/* Chart with Y-Axis */}
      <div className="flex gap-3 items-stretch">
        <div className="flex flex-col justify-between text-[10px] text-slate-400 py-1 select-none">
          {[...Y_TICKS].reverse().map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        <div className="flex-1 overflow-hidden">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-44 overflow-visible"
            role="img"
            aria-label="Website analytics dual-line chart"
          >
            <defs>
              <linearGradient id="visitorsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = Math.round(height - ratio * (height - 14) - 7);
              return (
                <line
                  key={ratio}
                  x1={0}
                  y1={y}
                  x2={width}
                  y2={y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeDasharray="4 4"
                />
              );
            })}

            <polygon points={vArea} fill="url(#visitorsGrad)" />
            <polygon points={pArea} fill="url(#viewsGrad)" />

            <polyline
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={pPts}
            />
            <polyline
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={vPts}
            />

            {vCoords.map((c, idx) => (
              <circle
                key={`v-${idx}`}
                cx={c.x}
                cy={c.y}
                r="4"
                fill="#0a142e"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />
            ))}
            {pCoords.map((c, idx) => (
              <circle
                key={`p-${idx}`}
                cx={c.x}
                cy={c.y}
                r="3.5"
                fill="#0a142e"
                stroke="#f59e0b"
                strokeWidth="2.5"
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 pl-7 border-t border-white/10">
        {LABELS.map((lbl) => (
          <span key={lbl}>{lbl}</span>
        ))}
      </div>
    </div>
  );
}
