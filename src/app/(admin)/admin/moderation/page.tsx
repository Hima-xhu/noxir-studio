"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Check, ShieldAlert, Trash2, Eye } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const initialModerationItems = [
  { id: "mod_1", target: "Anime Montage Edit v2", targetType: "PROJECT", reporter: "Sarah Connor", reason: "Potential Copyright Violation (Unlicensed Music Clip)", date: "3 hours ago", status: "PENDING" },
  { id: "mod_2", target: "spammer_creator_99", targetType: "USER", reporter: "Marcus Johnson", reason: "Spam posting duplicate design templates", date: "1 day ago", status: "PENDING" },
  { id: "mod_3", target: "Gojo VS Sukuna Raw Clip", targetType: "UPLOAD", reporter: "Automated System Check", reason: "Flagged by NSFW filter check", date: "2 days ago", status: "PENDING" },
  { id: "mod_4", target: "Cyberpunk Showreel pack", targetType: "PROJECT", reporter: "Yuki Tanaka", reason: "DMCA copyright notice", date: "1 week ago", status: "RESOLVED" }
];

export default function ModerationPage() {
  const [items, setItems] = useState(initialModerationItems);

  const handleAction = (id: string, action: "RESOLVE" | "REMOVE") => {
    setItems(items.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: action === "RESOLVE" ? "RESOLVED" : "REMOVED"
        };
      }
      return item;
    }));
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Content Moderation Queue</h1>
        <p className="text-[var(--muted-fg)] mt-1">Review flagged projects, assets, and user accounts</p>
      </div>

      {/* Queue container */}
      <Card className="overflow-hidden bg-[var(--surface)] border border-[var(--border-color)]">
        <div className="divide-y divide-[var(--border-color)]">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className={`p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all ${
                  item.status === "PENDING" ? "bg-red-500/[0.01] hover:bg-red-500/[0.03]" : "opacity-60 hover:opacity-100"
                }`}
              >
                {/* Issue Details */}
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl shrink-0 mt-1 border ${
                    item.status === "PENDING"
                      ? "bg-amber-500/10 border-amber-500/20 text-amber-500"
                      : item.status === "RESOLVED"
                      ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
                      : "bg-zinc-500/10 border-zinc-500/20 text-zinc-400"
                  }`}>
                    <AlertTriangle className="h-5 w-5" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-semibold text-white text-base">{item.target}</span>
                      <Badge variant="purple">{item.targetType}</Badge>
                      <Badge variant={item.status === "PENDING" ? "warning" : item.status === "RESOLVED" ? "success" : "default"}>
                        {item.status}
                      </Badge>
                    </div>

                    <p className="text-xs text-red-400 font-medium">Reason: {item.reason}</p>
                    <div className="flex items-center gap-3 text-[10px] text-[var(--muted-fg)] pt-1">
                      <span>Reporter: {item.reporter}</span>
                      <span>•</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>

                {/* Actions Panel */}
                {item.status === "PENDING" ? (
                  <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
                    <button
                      onClick={() => handleAction(item.id, "RESOLVE")}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10 text-xs font-semibold transition-all cursor-pointer"
                    >
                      <Check className="h-4 w-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleAction(item.id, "REMOVE")}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 text-xs font-semibold transition-all cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="text-xs text-[var(--muted-fg)] font-semibold italic shrink-0 self-end sm:self-center">
                    Resolved
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {items.length === 0 && (
            <div className="p-12 text-center text-[var(--muted-fg)]">
              All clear! No reports currently pending.
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
