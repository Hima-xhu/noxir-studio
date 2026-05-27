"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Sparkles,
  Users,
  Film,
  Clock,
  Check,
  Trash2,
  AlertCircle
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const initialNotifications = [
  {
    id: "not_1",
    title: "AI Suggestion Ready",
    message: "AI generated 5 custom transition concepts for your Anime Montage project.",
    category: "SYSTEM",
    time: "2 hours ago",
    read: false
  },
  {
    id: "not_2",
    title: "New Team Comment",
    message: "Marcus commented on 'Product Launch Reel': 'Love the color grade, but can we fix scene 4?'",
    category: "TEAM",
    time: "4 hours ago",
    read: false
  },
  {
    id: "not_3",
    title: "Export Completed",
    message: "Your video 'Glitch Transitions Showcase' has finished rendering in 4K.",
    category: "PROJECT",
    time: "1 day ago",
    read: true
  },
  {
    id: "not_4",
    title: "Team Invite Accepted",
    message: "Sarah joined your workspace as an Editor.",
    category: "TEAM",
    time: "1 day ago",
    read: true
  },
  {
    id: "not_5",
    title: "System Performance Alert",
    message: "Cloud encoding servers are experiencing minor slowdowns. Render queues might take slightly longer.",
    category: "SYSTEM",
    time: "2 days ago",
    read: false
  },
  {
    id: "not_6",
    title: "Project Archived",
    message: "The project 'Minimal Logo Intro' was archived automatically due to inactivity.",
    category: "PROJECT",
    time: "1 week ago",
    read: true
  },
  {
    id: "not_7",
    title: "Billing Invoice Available",
    message: "Your Pro Subscription invoice for May 2026 is now available for download.",
    category: "SYSTEM",
    time: "2 weeks ago",
    read: true
  }
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeTab, setActiveTab] = useState("ALL"); // ALL, UNREAD, SYSTEM, PROJECT, TEAM

  const filteredNotifications = useMemo(() => {
    return notifications.filter((not) => {
      if (activeTab === "UNREAD") return !not.read;
      if (activeTab === "ALL") return true;
      return not.category === activeTab;
    });
  }, [notifications, activeTab]);

  const unreadCount = useMemo(() => {
    return notifications.filter(not => !not.read).length;
  }, [notifications]);

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleMarkSingleRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "SYSTEM":
        return <AlertCircle className="h-4 w-4 text-violet-400" />;
      case "TEAM":
        return <Users className="h-4 w-4 text-pink-400" />;
      case "PROJECT":
        return <Film className="h-4 w-4 text-blue-400" />;
      default:
        return <Bell className="h-4 w-4 text-zinc-400" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Title block */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-white">Notifications</h1>
            {unreadCount > 0 && <Badge variant="purple">{unreadCount} New</Badge>}
          </div>
          <p className="text-[var(--muted-fg)] mt-1">Stay updated with your projects, team activity, and system alerts</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="secondary" size="sm" icon={<Check className="h-4 w-4" />} onClick={handleMarkAllRead}>
            Mark all as read
          </Button>
        )}
      </div>

      {/* Tabs list */}
      <div className="flex bg-[var(--surface)] p-1 rounded-xl border border-[var(--border-color)] overflow-x-auto whitespace-nowrap">
        {["ALL", "UNREAD", "SYSTEM", "PROJECT", "TEAM"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === tab
                ? "bg-violet-600 text-white shadow-sm"
                : "text-[var(--muted-fg)] hover:text-white"
            }`}
          >
            {tab.charAt(0) + tab.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* Notification items */}
      <Card className="overflow-hidden bg-[var(--surface)] border border-[var(--border-color)]">
        <div className="divide-y divide-[var(--border-color)]">
          <AnimatePresence initial={false}>
            {filteredNotifications.map((not) => (
              <motion.div
                layout
                key={not.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -25 }}
                className={`p-5 flex gap-4 transition-colors ${
                  !not.read ? "bg-violet-500/5 hover:bg-violet-500/10" : "hover:bg-white/5"
                }`}
              >
                {/* Icon wrapper */}
                <div className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border border-[var(--border-color)] ${
                  !not.read ? "bg-violet-500/10 border-violet-500/20" : "bg-[var(--background)]"
                }`}>
                  {getCategoryIcon(not.category)}
                </div>

                {/* Message details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-sm font-semibold text-white truncate">{not.title}</h4>
                    <div className="flex items-center gap-1.5 text-[10px] text-[var(--muted-fg)] shrink-0">
                      <Clock className="h-3 w-3" />
                      {not.time}
                    </div>
                  </div>
                  <p className="text-xs text-[var(--muted-fg)] mt-1.5 leading-relaxed">
                    {not.message}
                  </p>

                  {/* Actions inside list item */}
                  <div className="flex items-center gap-4 mt-3">
                    {!not.read && (
                      <button
                        onClick={() => handleMarkSingleRead(not.id)}
                        className="text-[10px] font-bold text-violet-400 hover:text-violet-300 transition-colors uppercase tracking-wider"
                      >
                        Mark as read
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(not.id)}
                      className="text-[10px] font-bold text-zinc-500 hover:text-red-400 transition-colors uppercase tracking-wider flex items-center gap-1"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </div>
                </div>

                {/* Red unread dot indicator */}
                {!not.read && (
                  <div className="h-2 w-2 rounded-full bg-violet-500 shrink-0 self-center" />
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredNotifications.length === 0 && (
            <div className="p-12 text-center text-[var(--muted-fg)] text-sm">
              All caught up! No notifications in this category.
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
