"use client";

import React, { useState } from "react";

const LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const VISITORS = [10, 14, 13, 19, 25, 22, 26];
const PAGE_VIEWS = [6, 9, 8, 12, 16, 13, 17];

function buildPolyline(points: number[], width: number, height: number, maxVal: number) {
  const stepX = width / (points.length - 1);
  return points
    .map((val, idx) => {
      const x = Math.round(idx * stepX);
      const y = Math.round(height - (val / maxVal) * (height - 16) - 8);
      return `${x},${y}`;
    })
    .join(" ");
}

export default function AnalyticsChart() {
  const [period, setPeriod] = useState("month");
  const maxVal = 32;
  const width = 520;
  const height = 165;

  const visitorsPts = buildPolyline(VISITORS, width, height, maxVal);
  const viewsPts = buildPolyline(PAGE_VIEWS, width, height, maxVal);

  return (
    <div className="rounded-2xl bg-[#0d1836] border border-white/10 p-5 shadow-lg flex flex-col justify-between h-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <h2 className="font-heading font-bold text-base text-white">
          Website Analytics
        </h2>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          aria-label="Analytics period"
          className="rounded-lg bg-[#142249] border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer"
        >
          <option value="month">This Month</option>
          <option value="week">This Week</option>
        </select>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-4 text-[11px] font-medium text-slate-300 mb-2">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]" />
          Visitors
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
          Page Views
        </span>
      </div>

      {/* SVG Dual-line Chart */}
      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-44 overflow-visible"
          role="img"
          aria-label="Website analytics dual-line chart"
        >
          {[0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = Math.round(height - ratio * (height - 16) - 8);
            return (
              <line
                key={ratio}
                x1={0}
                y1={y}
                x2={width}
                y2={y}
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="4 4"
              />
            );
          })}

          <polyline
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={viewsPts}
          />
          <polyline
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={visitorsPts}
          />

          {VISITORS.map((val, idx) => {
            const x = Math.round((idx * width) / (VISITORS.length - 1));
            const y = Math.round(height - (val / maxVal) * (height - 16) - 8);
            return (
              <circle
                key={`v-${idx}`}
                cx={x}
                cy={y}
                r="3.5"
                fill="#0d1836"
                stroke="#3b82f6"
                strokeWidth="2"
              />
            );
          })}
          {PAGE_VIEWS.map((val, idx) => {
            const x = Math.round((idx * width) / (PAGE_VIEWS.length - 1));
            const y = Math.round(height - (val / maxVal) * (height - 16) - 8);
            return (
              <circle
                key={`p-${idx}`}
                cx={x}
                cy={y}
                r="3"
                fill="#0d1836"
                stroke="#f59e0b"
                strokeWidth="2"
              />
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/10">
        {LABELS.map((lbl) => (
          <span key={lbl}>{lbl}</span>
        ))}
      </div>
    </div>
  );
}
