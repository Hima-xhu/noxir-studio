"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar as CalendarIcon,
  Clock,
  Plus,
  Youtube,
  Instagram,
  Twitter,
  Video,
  ChevronLeft,
  ChevronRight,
  Globe,
  Share2,
  Trash2
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

// Platform styling and icons helper
const platformMeta: Record<string, { color: string; bg: string; border: string; icon: any; label: string }> = {
  YOUTUBE: {
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    icon: Youtube,
    label: "YouTube"
  },
  TIKTOK: {
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    icon: Video, // Fallback for TikTok
    label: "TikTok"
  },
  INSTAGRAM: {
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
    icon: Instagram,
    label: "Instagram"
  },
  TWITTER: {
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    icon: Twitter,
    label: "Twitter / X"
  }
};

const weekDays = [
  { key: "MON", label: "Monday", date: "Jun 01" },
  { key: "TUE", label: "Tuesday", date: "Jun 02" },
  { key: "WED", label: "Wednesday", date: "Jun 03" },
  { key: "THU", label: "Thursday", date: "Jun 04" },
  { key: "FRI", label: "Friday", date: "Jun 05" },
  { key: "SAT", label: "Saturday", date: "Jun 06" },
  { key: "SUN", label: "Sunday", date: "Jun 07" }
];

const initialScheduledItems = [
  {
    id: "sch_1",
    title: "Anime Montage - Season Finale",
    platform: "YOUTUBE",
    time: "18:00",
    day: "MON",
    status: "SCHEDULED"
  },
  {
    id: "sch_2",
    title: "Velocity Edit Tutorial pt. 1",
    platform: "TIKTOK",
    time: "14:30",
    day: "WED",
    status: "SCHEDULED"
  },
  {
    id: "sch_3",
    title: "Sleek Transition Showreel",
    platform: "INSTAGRAM",
    time: "16:00",
    day: "THU",
    status: "SCHEDULED"
  },
  {
    id: "sch_4",
    title: "Neon Lower Thirds Asset Pack",
    platform: "TWITTER",
    time: "11:00",
    day: "FRI",
    status: "DRAFT"
  },
  {
    id: "sch_5",
    title: "AMV - Jujutsu Kaisen Edit",
    platform: "YOUTUBE",
    time: "17:00",
    day: "SAT",
    status: "SCHEDULED"
  },
  {
    id: "sch_6",
    title: "Daily VFX Speedrun",
    platform: "TIKTOK",
    time: "12:00",
    day: "SUN",
    status: "DRAFT"
  }
];

export default function SchedulePage() {
  const [items, setItems] = useState(initialScheduledItems);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: "", platform: "YOUTUBE", time: "12:00", day: "MON" });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title.trim()) return;

    const post = {
      id: `sch_${Date.now()}`,
      title: newPost.title,
      platform: newPost.platform,
      time: newPost.time,
      day: newPost.day,
      status: "SCHEDULED"
    };

    setItems([...items, post]);
    setNewPost({ title: "", platform: "YOUTUBE", time: "12:00", day: "MON" });
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Title block */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Content Schedule</h1>
          <p className="text-[var(--muted-fg)] mt-1">Plan, schedule, and automate your content pipeline</p>
        </div>
        <Button variant="gradient" icon={<Plus className="h-4 w-4" />} onClick={() => setShowAddForm(true)}>
          Schedule Post
        </Button>
      </div>

      {/* Week navigator Header */}
      <div className="flex items-center justify-between bg-[var(--surface)] p-4 rounded-2xl border border-[var(--border-color)]">
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 text-violet-400" />
          <span className="font-semibold text-white">Week of June 01, 2026</span>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 rounded-xl hover:bg-white/5 text-[var(--muted-fg)] hover:text-white transition-all">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button className="px-3 py-1.5 rounded-xl hover:bg-white/5 text-xs font-semibold text-white">
            Today
          </button>
          <button className="p-2 rounded-xl hover:bg-white/5 text-[var(--muted-fg)] hover:text-white transition-all">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Adding form dialog overlay */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-xl space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Schedule New Post</h3>
            <form onSubmit={handleCreatePost} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[var(--muted-fg)]">Post Title</label>
                <input
                  type="text"
                  placeholder="e.g. Speedramp Tutorial Reel"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 px-3.5 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--muted-fg)]">Platform</label>
                  <select
                    value={newPost.platform}
                    onChange={(e) => setNewPost({ ...newPost, platform: e.target.value })}
                    className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    <option value="YOUTUBE">YouTube</option>
                    <option value="TIKTOK">TikTok</option>
                    <option value="INSTAGRAM">Instagram</option>
                    <option value="TWITTER">Twitter / X</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--muted-fg)]">Publish Day</label>
                  <select
                    value={newPost.day}
                    onChange={(e) => setNewPost({ ...newPost, day: e.target.value })}
                    className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    {weekDays.map(d => (
                      <option key={d.key} value={d.key}>{d.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[var(--muted-fg)]">Time</label>
                <input
                  type="time"
                  value={newPost.time}
                  onChange={(e) => setNewPost({ ...newPost, time: e.target.value })}
                  className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button variant="secondary" size="sm" type="button" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  Schedule
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Week Calendar Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
        {weekDays.map((day) => {
          const dayItems = items.filter((item) => item.day === day.key);
          return (
            <div
              key={day.key}
              className="flex flex-col bg-[var(--surface)] rounded-2xl border border-[var(--border-color)] overflow-hidden min-h-[300px]"
            >
              {/* Day title */}
              <div className="p-4 border-b border-[var(--border-color)] bg-[var(--background)] flex items-center justify-between">
                <div>
                  <span className="text-sm font-semibold text-white block">{day.key}</span>
                  <span className="text-[10px] text-[var(--muted-fg)]">{day.date}</span>
                </div>
                {dayItems.length > 0 && (
                  <Badge variant="purple">{dayItems.length}</Badge>
                )}
              </div>

              {/* Day scheduled cards */}
              <div className="p-3 flex-1 flex flex-col gap-3">
                {dayItems.map((item) => {
                  const meta = platformMeta[item.platform];
                  const PlatformIcon = meta.icon;
                  return (
                    <motion.div
                      layout
                      key={item.id}
                      className={`p-3 rounded-xl border ${meta.bg} ${meta.border} flex flex-col justify-between gap-3 relative group`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <span className={`flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase ${meta.color}`}>
                            <PlatformIcon className="h-3 w-3" />
                            {meta.label}
                          </span>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 text-zinc-500 hover:text-red-400 rounded"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                        <h4 className="text-xs font-semibold text-white mt-1.5 leading-relaxed line-clamp-2">
                          {item.title}
                        </h4>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <span className="flex items-center gap-1 text-[10px] text-[var(--muted-fg)]">
                          <Clock className="h-3 w-3" />
                          {item.time}
                        </span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                          item.status === "SCHEDULED" ? "bg-violet-500/20 text-violet-400" : "bg-zinc-500/20 text-zinc-400"
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}

                {dayItems.length === 0 && (
                  <div className="flex-1 flex items-center justify-center border border-dashed border-[var(--border-color)] rounded-xl p-4">
                    <span className="text-[10px] text-[var(--muted-fg)] text-center">Empty</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
