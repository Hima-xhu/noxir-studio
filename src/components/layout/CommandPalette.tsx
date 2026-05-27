"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  FolderKanban,
  BarChart3,
  Sparkles,
  Settings,
  Users,
  Palette,
  Calendar,
  Plus,
  ArrowRight,
} from "lucide-react";
import { useAppStore } from "@/stores/app-store";
import { useRouter } from "next/navigation";

interface CommandItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  action: () => void;
  category: string;
}

export function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen } = useAppStore();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: "dashboard",
        label: "Go to Dashboard",
        icon: <BarChart3 className="h-4 w-4" />,
        action: () => router.push("/dashboard"),
        category: "Navigation",
      },
      {
        id: "projects",
        label: "Go to Projects",
        icon: <FolderKanban className="h-4 w-4" />,
        action: () => router.push("/dashboard/projects"),
        category: "Navigation",
      },
      {
        id: "ai",
        label: "Open AI Assistant",
        icon: <Sparkles className="h-4 w-4" />,
        action: () => router.push("/dashboard/ai-assistant"),
        category: "Navigation",
      },
      {
        id: "analytics",
        label: "View Analytics",
        icon: <BarChart3 className="h-4 w-4" />,
        action: () => router.push("/dashboard/analytics"),
        category: "Navigation",
      },
      {
        id: "portfolio",
        label: "Manage Portfolio",
        icon: <Palette className="h-4 w-4" />,
        action: () => router.push("/dashboard/portfolio"),
        category: "Navigation",
      },
      {
        id: "team",
        label: "Team Workspace",
        icon: <Users className="h-4 w-4" />,
        action: () => router.push("/dashboard/team"),
        category: "Navigation",
      },
      {
        id: "schedule",
        label: "Content Schedule",
        icon: <Calendar className="h-4 w-4" />,
        action: () => router.push("/dashboard/schedule"),
        category: "Navigation",
      },
      {
        id: "settings",
        label: "Open Settings",
        icon: <Settings className="h-4 w-4" />,
        action: () => router.push("/dashboard/settings"),
        category: "Navigation",
      },
      {
        id: "new-project",
        label: "Create New Project",
        icon: <Plus className="h-4 w-4" />,
        action: () => router.push("/dashboard/projects/new"),
        category: "Actions",
      },
    ],
    [router]
  );

  const filtered = useMemo(() => {
    if (!query) return commands;
    return commands.filter((c) =>
      c.label.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, commands]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
        return;
      }

      if (!commandPaletteOpen) return;

      if (e.key === "Escape") {
        setCommandPaletteOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
          setCommandPaletteOpen(false);
          setQuery("");
        }
      }
    },
    [commandPaletteOpen, setCommandPaletteOpen, filtered, selectedIndex]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const groupedCommands = useMemo(() => {
    const groups: Record<string, CommandItem[]> = {};
    filtered.forEach((cmd) => {
      if (!groups[cmd.category]) groups[cmd.category] = [];
      groups[cmd.category].push(cmd);
    });
    return groups;
  }, [filtered]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={() => {
              setCommandPaletteOpen(false);
              setQuery("");
            }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-[20%] z-50 w-full max-w-lg -translate-x-1/2 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-color)] px-4 py-3">
              <Search className="h-5 w-5 text-[var(--muted-fg)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted-fg)]"
              />
              <kbd className="rounded bg-[var(--muted)] px-2 py-1 text-[10px] font-mono text-[var(--muted-fg)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {Object.entries(groupedCommands).map(([category, items]) => (
                <div key={category}>
                  <p className="px-3 py-2 text-xs font-semibold text-[var(--muted-fg)] uppercase tracking-wider">
                    {category}
                  </p>
                  {items.map((cmd) => {
                    const isSelected =
                      filtered.indexOf(cmd) === selectedIndex;
                    return (
                      <button
                        key={cmd.id}
                        onClick={() => {
                          cmd.action();
                          setCommandPaletteOpen(false);
                          setQuery("");
                        }}
                        onMouseEnter={() =>
                          setSelectedIndex(filtered.indexOf(cmd))
                        }
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                          isSelected
                            ? "bg-violet-600/10 text-violet-400"
                            : "text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
                        }`}
                      >
                        <span
                          className={
                            isSelected
                              ? "text-violet-400"
                              : "text-[var(--muted-fg)]"
                          }
                        >
                          {cmd.icon}
                        </span>
                        <span>{cmd.label}</span>
                        {isSelected && (
                          <ArrowRight className="ml-auto h-4 w-4 text-violet-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="px-4 py-8 text-center text-sm text-[var(--muted-fg)]">
                  No commands found for &quot;{query}&quot;
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
