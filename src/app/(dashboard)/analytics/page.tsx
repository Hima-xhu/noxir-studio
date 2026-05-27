"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Eye,
  Heart,
  Users,
  Film,
  TrendingUp,
  Calendar,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Share2
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

// Custom hook to ensure client-only rendering for Recharts to prevent hydration errors
function useIsMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
}

// Analytics Mock Data
const viewsData = [
  { day: "May 01", views: 2400, likes: 400 },
  { day: "May 05", views: 3200, likes: 620 },
  { day: "May 10", views: 5800, likes: 1100 },
  { day: "May 15", views: 4900, likes: 980 },
  { day: "May 20", views: 7200, likes: 1650 },
  { day: "May 25", views: 8100, likes: 1900 },
  { day: "May 27", views: 12400, likes: 2900 }
];

const performanceByType = [
  { name: "Anime Montage", count: 8, views: 35000 },
  { name: "Vlogs & Reels", count: 12, views: 18000 },
  { name: "Motion Graphics", count: 5, views: 12000 },
  { name: "Design Assets", count: 14, views: 9000 }
];

export default function AnalyticsPage() {
  const isMounted = useIsMounted();
  const [timeRange, setTimeRange] = useState("30d"); // 7d, 30d, 90d

  const stats = [
    {
      title: "Total Views",
      value: "54,320",
      change: "+12.5%",
      positive: true,
      icon: Eye,
      color: "text-violet-400",
      bg: "bg-violet-500/10"
    },
    {
      title: "Engagement Rate",
      value: "8,750",
      change: "+8.2%",
      positive: true,
      icon: Heart,
      color: "text-pink-400",
      bg: "bg-pink-500/10"
    },
    {
      title: "New Followers",
      value: "2,340",
      change: "+15.3%",
      positive: true,
      icon: Users,
      color: "text-blue-400",
      bg: "bg-blue-500/10"
    },
    {
      title: "Uploads Count",
      value: "39",
      change: "-2.1%",
      positive: false,
      icon: Film,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Title block */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Analytics</h1>
          <p className="text-[var(--muted-fg)] mt-1">
            Real-time insights and content performance metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
            Export CSV
          </Button>
          <Button variant="secondary" size="sm" icon={<Share2 className="h-4 w-4" />}>
            Share Reports
          </Button>
        </div>
      </div>

      {/* Time range switcher */}
      <div className="flex items-center justify-between bg-[var(--surface)] p-2.5 rounded-xl border border-[var(--border-color)] max-w-xs">
        {["7d", "30d", "90d"].map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`flex-1 text-center py-1.5 rounded-lg text-xs font-semibold transition-all ${
              timeRange === range
                ? "bg-violet-600 text-white shadow"
                : "text-[var(--muted-fg)] hover:text-white"
            }`}
          >
            {range === "7d" ? "Last 7 Days" : range === "30d" ? "Last 30 Days" : "Last 90 Days"}
          </button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} className="p-6 bg-[var(--surface)] border border-[var(--border-color)]">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[var(--muted-fg)]">{stat.title}</span>
                <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-3xl font-bold text-white tracking-tight">{stat.value}</span>
                <div className="flex items-center gap-1.5 mt-2">
                  {stat.positive ? (
                    <ArrowUpRight className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-red-400" />
                  )}
                  <span className={`text-xs font-semibold ${stat.positive ? "text-emerald-500" : "text-red-400"}`}>
                    {stat.change}
                  </span>
                  <span className="text-[10px] text-[var(--muted-fg)]">vs last period</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charting Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Line Chart: Views over time */}
        <Card className="lg:col-span-2 p-6 bg-[var(--surface)] border border-[var(--border-color)] flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-white">Views & Interaction</h3>
              <p className="text-xs text-[var(--muted-fg)] mt-0.5">Performance over the selected period</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <span className="flex items-center gap-1.5 text-violet-400">
                <span className="h-2 w-2 rounded-full bg-violet-500" />
                Views
              </span>
              <span className="flex items-center gap-1.5 text-pink-400">
                <span className="h-2 w-2 rounded-full bg-pink-500" />
                Likes
              </span>
            </div>
          </div>

          <div className="h-80 w-full">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={viewsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis
                    dataKey="day"
                    stroke="rgba(255,255,255,0.3)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.3)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(10,10,15,0.95)",
                      borderColor: "rgba(124,58,237,0.2)",
                      borderRadius: "12px",
                      color: "white",
                      fontSize: "12px"
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="views"
                    stroke="#8b5cf6"
                    strokeWidth={3}
                    dot={{ fill: "#8b5cf6", strokeWidth: 0, r: 4 }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="likes"
                    stroke="#ec4899"
                    strokeWidth={2}
                    dot={{ fill: "#ec4899", strokeWidth: 0, r: 3 }}
                    activeDot={{ r: 5, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full bg-[var(--background)] animate-pulse rounded-xl" />
            )}
          </div>
        </Card>

        {/* Bar Chart: Content performance by type */}
        <Card className="p-6 bg-[var(--surface)] border border-[var(--border-color)] flex flex-col">
          <div className="mb-6">
            <h3 className="font-semibold text-white">Views by Format</h3>
            <p className="text-xs text-[var(--muted-fg)] mt-0.5">Distribution of traffic across templates</p>
          </div>

          <div className="h-80 w-full flex-1">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceByType} layout="vertical" margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} vertical={true} />
                  <XAxis
                    type="number"
                    stroke="rgba(255,255,255,0.3)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    stroke="rgba(255,255,255,0.3)"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(10,10,15,0.95)",
                      borderColor: "rgba(124,58,237,0.2)",
                      borderRadius: "12px",
                      color: "white",
                      fontSize: "12px"
                    }}
                  />
                  <Bar dataKey="views" fill="#8b5cf6" radius={[0, 8, 8, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full bg-[var(--background)] animate-pulse rounded-xl" />
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
