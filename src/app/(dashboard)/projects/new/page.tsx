"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Video,
  Zap,
  Film,
  Sparkles,
  Check,
  Globe,
  Lock,
  Tag
} from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";

export default function NewProjectPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "VIDEO", // VIDEO, ANIME, MOTION, DESIGN
    visibility: "PUBLIC", // PUBLIC, PRIVATE
    tags: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) {
      newErrors.title = "Project title is required";
    } else if (formData.title.length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.push("/dashboard/projects");
    }, 1500);
  };

  const projectTypes = [
    { value: "VIDEO", label: "Video Edit", icon: Video, desc: "Standard YouTube, reels, or vlog edits", color: "from-blue-600 to-cyan-500" },
    { value: "ANIME", label: "Anime Edit / AMV", icon: Zap, desc: "Velocity edits, beat syncing, overlays", color: "from-amber-500 to-orange-600" },
    { value: "MOTION", label: "Motion Graphics", icon: Film, desc: "Lower thirds, title effects, transitions", color: "from-pink-500 to-rose-600" },
    { value: "DESIGN", label: "Thumbnail / Asset", icon: Sparkles, desc: "Banners, thumbnails, visual assets", color: "from-purple-500 to-indigo-600" }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Back Button */}
      <div>
        <Link
          href="/dashboard/projects"
          className="inline-flex items-center gap-2 text-sm text-[var(--muted-fg)] hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Create New Project</h1>
        <p className="text-[var(--muted-fg)]">Set up a new editing workspace and kick off your project.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="p-6 md:p-8 space-y-6 bg-[var(--surface)] border border-[var(--border-color)]">
          
          {/* Title */}
          <div className="space-y-2">
            <Input
              label="Project Title"
              placeholder="e.g. Summer Vacation Montage 2026"
              value={formData.title}
              onChange={(e) => {
                setFormData({ ...formData, title: e.target.value });
                if (errors.title) setErrors({ ...errors, title: "" });
              }}
              error={errors.title}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Description</label>
            <textarea
              placeholder="Tell us what this project is about... (optional)"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl p-4 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors h-28 resize-none"
            />
          </div>

          {/* Project Type Grid */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-white block">Project Type</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = formData.type === type.value;
                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, type: type.value })}
                    className={`flex items-start text-left p-4 rounded-2xl border transition-all ${
                      isSelected
                        ? "border-violet-500 bg-violet-500/10 shadow-lg shadow-violet-500/5"
                        : "border-[var(--border-color)] bg-[var(--background)] hover:border-white/10"
                    }`}
                  >
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${type.color} text-white shrink-0 mr-4`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white text-sm">{type.label}</span>
                        {isSelected && (
                          <div className="h-4 w-4 rounded-full bg-violet-600 flex items-center justify-center">
                            <Check className="h-3 w-3 text-white" strokeWidth={3} />
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-[var(--muted-fg)] mt-1 line-clamp-1">{type.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visibility & Tags Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--border-color)]">
            
            {/* Visibility Toggle */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-white block">Visibility</label>
              <div className="grid grid-cols-2 gap-3 p-1 bg-[var(--background)] rounded-xl border border-[var(--border-color)]">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, visibility: "PUBLIC" })}
                  className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                    formData.visibility === "PUBLIC"
                      ? "bg-violet-600 text-white shadow-sm"
                      : "text-[var(--muted-fg)] hover:text-white"
                  }`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  Public
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, visibility: "PRIVATE" })}
                  className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                    formData.visibility === "PRIVATE"
                      ? "bg-violet-600 text-white shadow-sm"
                      : "text-[var(--muted-fg)] hover:text-white"
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  Private
                </button>
              </div>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-white block">Tags</label>
              <div className="relative">
                <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
                <input
                  type="text"
                  placeholder="e.g. neon, glitch, intro"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                />
              </div>
              <p className="text-[10px] text-[var(--muted-fg)]">Separate tags with commas</p>
            </div>
          </div>

        </Card>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-4">
          <Link href="/dashboard/projects">
            <Button variant="secondary" type="button">Cancel</Button>
          </Link>
          <Button variant="gradient" type="submit" loading={loading}>
            Create Project
          </Button>
        </div>
      </form>
    </div>
  );
}
