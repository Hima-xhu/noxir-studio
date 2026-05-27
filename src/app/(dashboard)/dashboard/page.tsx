"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Eye,
  Heart,
  Users,
  TrendingUp,
  FolderKanban,
  Sparkles,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  ChevronRight,
  Play,
  Zap,
  Target,
  Film,
} from "lucide-react";
import Link from "next/link";
import { getGreeting } from "@/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

function StatCard({
  title,
  value,
  change,
  positive,
  icon: Icon,
  gradient,
}: {
  title: string;
  value: number;
  change: string;
  positive: boolean;
  icon: React.ElementType;
  gradient: string;
}) {
  return (
    <motion.div
      variants={item}
      className="group relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 transition-all hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--muted-fg)]">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight">
            <AnimatedNumber value={value} />
          </p>
          <div className="mt-2 flex items-center gap-1">
            {positive ? (
              <ArrowUpRight className="h-4 w-4 text-emerald-500" />
            ) : (
              <ArrowDownRight className="h-4 w-4 text-red-400" />
            )}
            <span
              className={`text-sm font-medium ${
                positive ? "text-emerald-500" : "text-red-400"
              }`}
            >
              {change}
            </span>
            <span className="text-xs text-[var(--muted-fg)]">vs last month</span>
          </div>
        </div>
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}
        >
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
      {/* Decorative gradient line */}
      <div
        className={`absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r ${gradient} opacity-0 transition-opacity group-hover:opacity-100`}
      />
    </motion.div>
  );
}

function RecentProject({
  title,
  type,
  status,
  updated,
  thumbnail,
}: {
  title: string;
  type: string;
  status: string;
  updated: string;
  thumbnail: string;
}) {
  const statusColors: Record<string, string> = {
    ACTIVE: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    DRAFT: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    COMPLETED: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  };

  return (
    <motion.div
      variants={item}
      className="group flex items-center gap-4 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-4 transition-all hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 cursor-pointer"
    >
      <div
        className="h-12 w-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
        style={{ background: `linear-gradient(135deg, ${thumbnail}, transparent)` }}
      >
        {type === "VIDEO" ? "🎬" : type === "ANIME" ? "⚡" : "🎨"}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{title}</p>
        <p className="text-xs text-[var(--muted-fg)]">{updated}</p>
      </div>
      <span
        className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
          statusColors[status] || statusColors.DRAFT
        }`}
      >
        {status}
      </span>
      <ChevronRight className="h-4 w-4 text-[var(--muted-fg)] opacity-0 transition-opacity group-hover:opacity-100" />
    </motion.div>
  );
}

function ActivityItem({
  action,
  time,
  icon: Icon,
}: {
  action: string;
  time: string;
  icon: React.ElementType;
}) {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-500/10">
        <Icon className="h-4 w-4 text-violet-400" />
      </div>
      <div className="flex-1">
        <p className="text-sm">{action}</p>
        <p className="text-xs text-[var(--muted-fg)]">{time}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const greeting = getGreeting();

  const recentProjects = [
    { title: "Anime Montage - Season Finale", type: "ANIME", status: "ACTIVE", updated: "2 hours ago", thumbnail: "rgba(124,58,237,0.3)" },
    { title: "Product Launch Reel", type: "VIDEO", status: "DRAFT", updated: "5 hours ago", thumbnail: "rgba(59,130,246,0.3)" },
    { title: "Motion Graphics Pack", type: "MOTION", status: "COMPLETED", updated: "1 day ago", thumbnail: "rgba(236,72,153,0.3)" },
    { title: "YouTube Intro Template", type: "VIDEO", status: "ACTIVE", updated: "2 days ago", thumbnail: "rgba(16,185,129,0.3)" },
    { title: "AMV - Jujutsu Kaisen Edit", type: "ANIME", status: "DRAFT", updated: "3 days ago", thumbnail: "rgba(245,158,11,0.3)" },
  ];

  const activities = [
    { action: "Exported 'Anime Montage - Season Finale' in 4K", time: "2 hours ago", icon: Film },
    { action: "AI generated 5 caption hooks for your TikTok series", time: "4 hours ago", icon: Sparkles },
    { action: "New comment on 'Product Launch Reel' from @marcus", time: "6 hours ago", icon: Users },
    { action: "Completed task: Color grade scene 3-5", time: "Yesterday", icon: Target },
    { action: "Uploaded 3 new clips to project assets", time: "Yesterday", icon: Plus },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 to-purple-700 p-8"
      >
        <div className="relative z-10">
          <h1 className="text-3xl font-bold text-white">
            {greeting}, Creator ✨
          </h1>
          <p className="mt-2 text-violet-200">
            You have 3 projects in progress and 2 scheduled posts this week.
          </p>
          <div className="mt-4 flex gap-3">
            <Link
              href="/dashboard/projects/new"
              className="flex items-center gap-2 rounded-xl bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/30"
            >
              <Plus className="h-4 w-4" />
              New Project
            </Link>
            <Link
              href="/dashboard/ai-assistant"
              className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              <Sparkles className="h-4 w-4" />
              Ask AI
            </Link>
          </div>
        </div>
        {/* Background decorations */}
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20">
          <div className="absolute right-10 top-6 h-20 w-20 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute right-32 bottom-4 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <StatCard
          title="Total Views"
          value={54320}
          change="+12.5%"
          positive={true}
          icon={Eye}
          gradient="from-violet-600 to-purple-600"
        />
        <StatCard
          title="Engagement"
          value={8750}
          change="+8.2%"
          positive={true}
          icon={Heart}
          gradient="from-pink-500 to-rose-500"
        />
        <StatCard
          title="Followers"
          value={2340}
          change="+15.3%"
          positive={true}
          icon={Users}
          gradient="from-blue-500 to-cyan-500"
        />
        <StatCard
          title="Growth Rate"
          value={23}
          change="-2.1%"
          positive={false}
          icon={TrendingUp}
          gradient="from-emerald-500 to-teal-500"
        />
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Projects */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="lg:col-span-2 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Projects</h2>
            <Link
              href="/dashboard/projects"
              className="flex items-center gap-1 text-sm text-violet-400 hover:text-violet-300"
            >
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentProjects.map((project) => (
              <RecentProject key={project.title} {...project} />
            ))}
          </div>
        </motion.div>

        {/* Activity Feed + AI Widget */}
        <div className="space-y-6">
          {/* AI Quick Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-600/10 to-purple-600/5 p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600/20">
                <Sparkles className="h-4 w-4 text-violet-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">AI Assistant</h3>
                <p className="text-xs text-[var(--muted-fg)]">Ready to help</p>
              </div>
            </div>
            <p className="text-sm text-[var(--muted-fg)] mb-3">
              &quot;Try adding speed ramps to your anime edit for more dynamic energy!&quot;
            </p>
            <Link
              href="/dashboard/ai-assistant"
              className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300"
            >
              <Zap className="h-4 w-4" />
              Get More Ideas
            </Link>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5"
          >
            <h3 className="text-sm font-semibold mb-3">Recent Activity</h3>
            <div className="divide-y divide-[var(--border-color)]">
              {activities.map((activity, i) => (
                <ActivityItem key={i} {...activity} />
              ))}
            </div>
          </motion.div>

          {/* Productivity Tracker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5"
          >
            <h3 className="text-sm font-semibold mb-4">This Week</h3>
            <div className="space-y-3">
              {[
                { label: "Projects Completed", value: 3, max: 5, color: "bg-violet-500" },
                { label: "AI Prompts Used", value: 18, max: 25, color: "bg-blue-500" },
                { label: "Files Uploaded", value: 12, max: 20, color: "bg-emerald-500" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[var(--muted-fg)]">{stat.label}</span>
                    <span className="font-medium">
                      {stat.value}/{stat.max}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--muted)]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(stat.value / stat.max) * 100}%`,
                      }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`h-full rounded-full ${stat.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
