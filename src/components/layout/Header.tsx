"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Bell,
  Sun,
  Moon,
  Command,
  Menu,
  X,
  Volume2,
  VolumeX,
  Settings,
  LogOut,
  User,
} from "lucide-react";
import { useAppStore } from "@/stores/app-store";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function Header() {
  const {
    theme,
    toggleTheme,
    soundEnabled,
    toggleSound,
    setCommandPaletteOpen,
    setSidebarOpen,
    sidebarOpen,
  } = useAppStore();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const notifications = [
    { id: 1, title: "New comment on your project", time: "2m ago", read: false },
    { id: 2, title: "AI generated 5 new ideas", time: "1h ago", read: false },
    { id: 3, title: "Team invite from Studio X", time: "3h ago", read: true },
    { id: 4, title: "Project 'Anime Reel' exported", time: "5h ago", read: true },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border-color)] bg-[var(--surface)]/80 backdrop-blur-xl px-6">
      {/* Left: Mobile menu + Search */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden rounded-lg p-2 text-[var(--muted-fg)] hover:bg-[var(--surface-hover)]"
        >
          <Menu className="h-5 w-5" />
        </button>

        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--muted)] px-4 py-2 text-sm text-[var(--muted-fg)] transition-all hover:border-violet-500/30 hover:bg-[var(--surface-hover)] min-w-[200px] lg:min-w-[300px]"
        >
          <Search className="h-4 w-4" />
          <span>Search or type a command...</span>
          <div className="ml-auto flex items-center gap-1">
            <kbd className="rounded bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-mono font-semibold">
              ⌘
            </kbd>
            <kbd className="rounded bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-mono font-semibold">
              K
            </kbd>
          </div>
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          className="rounded-lg p-2 text-[var(--muted-fg)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
          title={soundEnabled ? "Mute sounds" : "Enable sounds"}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-[var(--muted-fg)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          <motion.div
            key={theme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </motion.div>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="relative rounded-lg p-2 text-[var(--muted-fg)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-violet-500 ring-2 ring-[var(--surface)]" />
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute right-0 top-12 w-80 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-[var(--border-color)] px-4 py-3">
                  <h3 className="text-sm font-semibold">Notifications</h3>
                  <button className="text-xs text-violet-400 hover:text-violet-300">
                    Mark all read
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        "flex items-start gap-3 px-4 py-3 transition-colors hover:bg-[var(--surface-hover)]",
                        !n.read && "bg-violet-500/5"
                      )}
                    >
                      {!n.read && (
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-violet-500" />
                      )}
                      <div className={cn(!n.read ? "" : "ml-5")}>
                        <p className="text-sm">{n.title}</p>
                        <p className="text-xs text-[var(--muted-fg)]">
                          {n.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/dashboard/notifications"
                  className="block border-t border-[var(--border-color)] px-4 py-3 text-center text-xs text-violet-400 hover:text-violet-300"
                >
                  View all notifications
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 rounded-xl p-1.5 transition-colors hover:bg-[var(--surface-hover)]"
          >
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
              NC
            </div>
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute right-0 top-12 w-56 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] shadow-2xl"
              >
                <div className="border-b border-[var(--border-color)] px-4 py-3">
                  <p className="text-sm font-semibold">NOXIR Creator</p>
                  <p className="text-xs text-[var(--muted-fg)]">
                    creator@noxir.studio
                  </p>
                </div>
                <div className="p-2">
                  <Link
                    href="/dashboard/settings"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--muted-fg)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                  >
                    <User className="h-4 w-4" />
                    Profile
                  </Link>
                  <Link
                    href="/dashboard/settings"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--muted-fg)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </Link>
                  <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10">
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
