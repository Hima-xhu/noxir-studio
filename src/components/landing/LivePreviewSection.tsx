"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ──────────────────── Animated Number ──────────────────── */

function AnimNumber({
  target,
  prefix = "",
  suffix = "",
  duration = 2000,
  start = false,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  start: boolean;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number;
    let raf: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.floor(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      }
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);

  return (
    <span>
      {prefix}
      {current.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ──────────────────── Mini Chart Bars ──────────────────── */

function MiniBarChart({ animate }: { animate: boolean }) {
  const bars = [35, 55, 45, 70, 60, 85, 50, 95, 65, 80, 40, 75, 90, 55, 100, 70, 60, 85, 45, 95];

  return (
    <div className="flex items-end gap-[3px] h-20">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={animate ? { height: `${h}%` } : { height: 0 }}
          transition={{ delay: i * 0.03, duration: 0.6, ease: "easeOut" }}
          className="flex-1 rounded-t-sm bg-gradient-to-t from-violet-600/80 to-violet-400/60 min-w-[3px]"
        />
      ))}
    </div>
  );
}

/* ──────────────────── Activity Dots ──────────────────── */

function ActivityGrid({ animate }: { animate: boolean }) {
  const weeks = 12;
  const days = 7;

  return (
    <div className="flex gap-1">
      {Array.from({ length: weeks }).map((_, w) => (
        <div key={w} className="flex flex-col gap-1">
          {Array.from({ length: days }).map((_, d) => {
            const intensity = Math.random();
            const delayVal = (w * days + d) * 0.008;
            let bgClass = "bg-white/5";
            if (intensity > 0.7) bgClass = "bg-violet-500";
            else if (intensity > 0.5) bgClass = "bg-violet-500/60";
            else if (intensity > 0.3) bgClass = "bg-violet-500/30";
            else if (intensity > 0.15) bgClass = "bg-violet-500/15";

            return (
              <motion.div
                key={`${w}-${d}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={animate ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: delayVal, duration: 0.2 }}
                className={`w-2.5 h-2.5 rounded-[2px] ${bgClass}`}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

/* ──────────────────── Sparkline ──────────────────── */

function Sparkline({ animate }: { animate: boolean }) {
  const points = [20, 35, 28, 42, 38, 55, 45, 60, 52, 68, 58, 72, 65, 78, 72, 85];
  const width = 200;
  const height = 40;
  const maxVal = Math.max(...points);
  const minVal = Math.min(...points);

  const pathData = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p - minVal) / (maxVal - minVal)) * height;
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  const areaPath = `${pathData} L ${width} ${height} L 0 ${height} Z`;

  return (
    <motion.svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-10"
      initial={{ opacity: 0 }}
      animate={animate ? { opacity: 1 } : {}}
      transition={{ delay: 0.5, duration: 0.8 }}
    >
      <defs>
        <linearGradient id="sparklineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(139,92,246,0.3)" />
          <stop offset="100%" stopColor="rgba(139,92,246,0)" />
        </linearGradient>
      </defs>
      <motion.path
        d={areaPath}
        fill="url(#sparklineGrad)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={animate ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ delay: 0.5, duration: 1.5 }}
      />
      <motion.path
        d={pathData}
        fill="none"
        stroke="rgba(139,92,246,0.8)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={animate ? { pathLength: 1 } : {}}
        transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
      />
    </motion.svg>
  );
}

/* ──────────────────── Live Preview Section ──────────────────── */

export default function LivePreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="preview"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#0a0a0f] overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/5 rounded-full blur-[200px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 mb-6">
            <span className="text-sm font-medium text-blue-400">Live Dashboard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Your command center,{" "}
            <span className="gradient-text">visualized</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Track every metric that matters. Real-time analytics, project progress,
            and AI insights — all in one beautiful dashboard.
          </p>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Outer glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 via-blue-600/20 to-pink-600/20 rounded-3xl blur-xl" />

          {/* Dashboard Card */}
          <div className="relative rounded-2xl bg-[#111118] border border-white/[0.08] overflow-hidden shadow-2xl">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="h-7 w-64 rounded-lg bg-white/5 flex items-center px-3">
                  <span className="text-xs text-white/30">studio.noxir.com/dashboard</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-white/5" />
                <div className="w-7 h-7 rounded-lg bg-white/5" />
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-6 grid grid-cols-1 lg:grid-cols-4 gap-4">
              {/* Stats Cards Row */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4"
              >
                <div className="text-xs text-white/40 mb-1">Total Views</div>
                <div className="text-2xl font-bold text-white">
                  <AnimNumber target={2847392} start={isInView} duration={2500} />
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs text-emerald-400">↑ 12.5%</span>
                  <span className="text-xs text-white/30">vs last month</span>
                </div>
                <Sparkline animate={isInView} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4"
              >
                <div className="text-xs text-white/40 mb-1">Subscribers</div>
                <div className="text-2xl font-bold text-white">
                  <AnimNumber target={48291} start={isInView} duration={2000} />
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs text-emerald-400">↑ 8.3%</span>
                  <span className="text-xs text-white/30">vs last month</span>
                </div>
                <Sparkline animate={isInView} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4"
              >
                <div className="text-xs text-white/40 mb-1">Projects</div>
                <div className="text-2xl font-bold text-white">
                  <AnimNumber target={156} start={isInView} duration={1500} />
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs text-violet-400">23 active</span>
                  <span className="text-xs text-white/30">right now</span>
                </div>
                <Sparkline animate={isInView} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4"
              >
                <div className="text-xs text-white/40 mb-1">Revenue</div>
                <div className="text-2xl font-bold text-white">
                  $<AnimNumber target={12849} start={isInView} duration={2000} />
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs text-emerald-400">↑ 23.1%</span>
                  <span className="text-xs text-white/30">vs last month</span>
                </div>
                <Sparkline animate={isInView} />
              </motion.div>

              {/* Main Chart Area */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="lg:col-span-3 rounded-xl bg-white/[0.03] border border-white/[0.06] p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm font-semibold text-white">Performance Overview</div>
                    <div className="text-xs text-white/40">Last 30 days engagement</div>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-violet-500" />
                      <span className="text-white/50">Views</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      <span className="text-white/50">Engagement</span>
                    </div>
                  </div>
                </div>
                <MiniBarChart animate={isInView} />
              </motion.div>

              {/* Activity Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="lg:col-span-1 rounded-xl bg-white/[0.03] border border-white/[0.06] p-5"
              >
                <div className="text-sm font-semibold text-white mb-1">Activity</div>
                <div className="text-xs text-white/40 mb-4">Contribution heatmap</div>
                <ActivityGrid animate={isInView} />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
