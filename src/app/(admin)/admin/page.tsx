"use client";

import { motion } from "framer-motion";
import {
  Users,
  Film,
  FolderOpen,
  Activity,
  UserCheck,
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  Database,
  ArrowUpRight
} from "lucide-react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0 },
};

export default function AdminPage() {
  const stats = [
    { title: "Total Users", value: 234, change: "+8.4%", positive: true, icon: Users, color: "from-blue-600 to-cyan-500" },
    { title: "Total Projects", value: 89, change: "+12.1%", positive: true, icon: Film, color: "from-violet-600 to-purple-600" },
    { title: "Total Teams", value: 12, change: "+4.2%", positive: true, icon: FolderOpen, color: "from-pink-500 to-rose-500" },
    { title: "Active Sessions", value: 42, change: "+15.0%", positive: true, icon: Activity, color: "from-emerald-500 to-teal-500" }
  ];

  const recentUsers = [
    { name: "John Doe", email: "john@example.com", role: "CREATOR", date: "2 hours ago", status: "Active" },
    { name: "Alice Smith", email: "alice@example.com", role: "CREATOR", date: "5 hours ago", status: "Active" },
    { name: "Bob Johnson", email: "bob@example.com", role: "ADMIN", date: "1 day ago", status: "Active" },
    { name: "Sarah Connor", email: "sarah@example.com", role: "CREATOR", date: "2 days ago", status: "Suspended" }
  ];

  const modQueue = [
    { reporter: "Sarah Connor", target: "proj_128", reason: "Copyright Violation", date: "3 hours ago", status: "PENDING" },
    { reporter: "Marcus Johnson", target: "user_491", reason: "Spam / Abuse", date: "1 day ago", status: "PENDING" }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--border-color)] pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Admin Dashboard</h1>
          <p className="text-[var(--muted-fg)] mt-1">Global platform metrics, users, and moderation controls</p>
        </div>
      </div>

      {/* Stats Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              variants={item}
              key={i}
              className="group relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 hover:border-red-500/20 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-[var(--muted-fg)] font-semibold uppercase tracking-wider">{stat.title}</p>
                  <p className="mt-2 text-3xl font-black text-white">{stat.value}</p>
                  <div className="mt-2 flex items-center gap-1">
                    <ArrowUpRight className="h-4 w-4 text-emerald-500" />
                    <span className="text-xs font-semibold text-emerald-500">{stat.change}</span>
                    <span className="text-[10px] text-[var(--muted-fg)]">vs last month</span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Double Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Recent Registrations Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Recent Users</h2>
            <Link href="/admin/users" className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1">
              View All Users <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <Card className="overflow-hidden bg-[var(--surface)] border border-[var(--border-color)]">
            <div className="divide-y divide-[var(--border-color)]">
              {recentUsers.map((u, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-xs font-bold text-red-400">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{u.name}</h4>
                      <span className="text-[10px] text-[var(--muted-fg)] block mt-0.5">{u.email}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <Badge variant={u.role === "ADMIN" ? "purple" : "default"}>{u.role}</Badge>
                    <span className="text-[10px] text-[var(--muted-fg)] hidden sm:inline">{u.date}</span>
                    <Badge variant={u.status === "Active" ? "success" : "danger"}>{u.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Side: Moderation Preview + DB Stats */}
        <div className="space-y-6">
          
          {/* Moderation queue */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Moderation Queue</h2>
              <Link href="/admin/moderation" className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1">
                View Queue <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <Card className="p-5 bg-[var(--surface)] border border-[var(--border-color)] space-y-4">
              {modQueue.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 pb-3 border-b border-[var(--border-color)] last:border-b-0 last:pb-0">
                  <AlertTriangle className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{item.target}</span>
                      <span className="text-[9px] text-[var(--muted-fg)]">{item.date}</span>
                    </div>
                    <p className="text-[10px] text-[var(--muted-fg)] mt-1">Reporter: {item.reporter}</p>
                    <p className="text-xs text-red-400 font-semibold mt-1.5">{item.reason}</p>
                  </div>
                </div>
              ))}
            </Card>
          </div>

          {/* Database stats */}
          <Card className="p-5 bg-[var(--surface)] border border-[var(--border-color)] space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-[var(--border-color)]">
              <Database className="h-5 w-5 text-red-500" />
              <h3 className="font-semibold text-white text-sm">Database Schema counts</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--muted-fg)]">User accounts</span>
                <span className="text-white font-bold">234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted-fg)]">Project records</span>
                <span className="text-white font-bold">89</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted-fg)]">Notification logs</span>
                <span className="text-white font-bold">1,024</span>
              </div>
            </div>
          </Card>

        </div>

      </div>
    </div>
  );
}
