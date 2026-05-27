"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Grid,
  List,
  Plus,
  SlidersHorizontal,
  Video,
  Zap,
  Sparkles,
  Film,
  Clock,
  Eye,
  MessageSquare,
  MoreVertical,
  Edit2,
  Trash2,
  Lock,
  Globe
} from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

// Initial projects mock data
const initialProjects = [
  {
    id: "proj_1",
    title: "Anime Montage - Season Finale",
    description: "High-pace montage with complex velocity edits, speed ramps, and neon overlays.",
    type: "ANIME",
    status: "ACTIVE",
    visibility: "PUBLIC",
    updatedAt: "2 hours ago",
    views: 1240,
    comments: 18,
    fileCount: 42,
    thumbnail: "rgba(124,58,237,0.2)"
  },
  {
    id: "proj_2",
    title: "Product Launch Reel",
    description: "Sleek, minimalist product video highlighting our key visual updates.",
    type: "VIDEO",
    status: "DRAFT",
    visibility: "PRIVATE",
    updatedAt: "5 hours ago",
    views: 0,
    comments: 0,
    fileCount: 15,
    thumbnail: "rgba(59,130,246,0.2)"
  },
  {
    id: "proj_3",
    title: "Motion Graphics Pack",
    description: "Futuristic lower-thirds, transitions, and title sequences.",
    type: "MOTION",
    status: "COMPLETED",
    visibility: "PUBLIC",
    updatedAt: "1 day ago",
    views: 4890,
    comments: 64,
    fileCount: 28,
    thumbnail: "rgba(236,72,153,0.2)"
  },
  {
    id: "proj_4",
    title: "YouTube Intro Template",
    description: "Neon themed 3D animated intro with glitch logo transitions.",
    type: "VIDEO",
    status: "ACTIVE",
    visibility: "PUBLIC",
    updatedAt: "2 days ago",
    views: 890,
    comments: 12,
    fileCount: 9,
    thumbnail: "rgba(16,185,129,0.2)"
  },
  {
    id: "proj_5",
    title: "AMV - Jujutsu Kaisen Edit",
    description: "Action-packed AMV showing character battle clips synched with bass drops.",
    type: "ANIME",
    status: "DRAFT",
    visibility: "PRIVATE",
    updatedAt: "3 days ago",
    views: 0,
    comments: 0,
    fileCount: 11,
    thumbnail: "rgba(245,158,11,0.2)"
  },
  {
    id: "proj_6",
    title: "Minimal Logo Intro",
    description: "A super clean and fast logo intro with smooth sound effects.",
    type: "DESIGN",
    status: "ARCHIVED",
    visibility: "PRIVATE",
    updatedAt: "1 week ago",
    views: 1520,
    comments: 29,
    fileCount: 6,
    thumbnail: "rgba(107,114,128,0.2)"
  }
];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL"); // ALL, ACTIVE, DRAFT, COMPLETED, ARCHIVED
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [projects, setProjects] = useState(initialProjects);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase()) ||
                            project.description.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "ALL" || project.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [projects, search, filter]);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this project?")) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const getProjectIcon = (type: string) => {
    switch (type) {
      case "ANIME":
        return <Zap className="h-4 w-4 text-amber-400" />;
      case "VIDEO":
        return <Video className="h-4 w-4 text-blue-400" />;
      case "MOTION":
        return <Film className="h-4 w-4 text-pink-400" />;
      default:
        return <Sparkles className="h-4 w-4 text-violet-400" />;
    }
  };

  const statusColors: Record<string, "success" | "warning" | "info" | "default"> = {
    ACTIVE: "success",
    DRAFT: "warning",
    COMPLETED: "info",
    ARCHIVED: "default"
  };

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Projects</h1>
          <p className="text-[var(--muted-fg)] mt-1">Manage and edit your creative assets</p>
        </div>
        <Link href="/dashboard/projects/new">
          <Button variant="gradient" icon={<Plus className="h-4 w-4" />}>
            New Project
          </Button>
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-[var(--surface)] p-4 rounded-2xl border border-[var(--border-color)]">
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Status Tabs */}
          <div className="flex p-1 bg-[var(--background)] rounded-xl border border-[var(--border-color)]">
            {["ALL", "ACTIVE", "DRAFT", "COMPLETED", "ARCHIVED"].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filter === status
                    ? "bg-violet-600 text-white shadow-sm"
                    : "text-[var(--muted-fg)] hover:text-white"
                }`}
              >
                {status.charAt(0) + status.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          {/* Grid/List View Toggles */}
          <div className="flex p-1 bg-[var(--background)] rounded-xl border border-[var(--border-color)]">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === "grid" ? "bg-white/10 text-white" : "text-[var(--muted-fg)] hover:text-white"
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === "list" ? "bg-white/10 text-white" : "text-[var(--muted-fg)] hover:text-white"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Projects Display */}
      {filteredProjects.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center border-dashed">
          <div className="h-12 w-12 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-4">
            <Film className="h-6 w-6 text-violet-400" />
          </div>
          <h3 className="text-lg font-semibold text-white">No projects found</h3>
          <p className="text-[var(--muted-fg)] mt-1 max-w-sm">
            Try adjusting your filters or search terms, or create a new project.
          </p>
          <Link href="/dashboard/projects/new" className="mt-4">
            <Button variant="secondary" size="sm">Create Project</Button>
          </Link>
        </Card>
      ) : viewMode === "grid" ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Link href={`/dashboard/projects/${project.id}`}>
                  <Card className="flex flex-col h-full hoverable group cursor-pointer relative overflow-hidden">
                    {/* Thumbnail placeholder */}
                    <div
                      className="h-40 rounded-t-xl flex items-center justify-center text-5xl relative group-hover:scale-[1.02] transition-transform duration-300"
                      style={{ background: `linear-gradient(135deg, ${project.thumbnail}, transparent)` }}
                    >
                      {project.type === "ANIME" ? "⚡" : project.type === "VIDEO" ? "🎬" : project.type === "MOTION" ? "✨" : "🎨"}
                      <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md text-xs font-semibold text-white flex items-center gap-1.5">
                        {getProjectIcon(project.type)}
                        {project.type}
                      </div>
                      <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md p-1.5 rounded-md text-white">
                        {project.visibility === "PUBLIC" ? <Globe className="h-3.5 w-3.5 text-emerald-400" /> : <Lock className="h-3.5 w-3.5 text-zinc-400" />}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-white text-base group-hover:text-violet-400 transition-colors truncate">
                            {project.title}
                          </h3>
                          <Badge variant={statusColors[project.status] || "default"}>
                            {project.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-[var(--muted-fg)] mt-2 line-clamp-2">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs text-[var(--muted-fg)]">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {project.updatedAt}
                        </span>
                        <div className="flex items-center gap-3">
                          {project.views > 0 && (
                            <span className="flex items-center gap-1">
                              <Eye className="h-3.5 w-3.5" />
                              {project.views}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Film className="h-3.5 w-3.5" />
                            {project.fileCount}
                          </span>
                          <button
                            onClick={(e) => handleDelete(project.id, e)}
                            className="p-1 rounded hover:bg-red-500/10 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <Card className="overflow-hidden">
          <div className="divide-y divide-[var(--border-color)]">
            {filteredProjects.map((project) => (
              <Link href={`/dashboard/projects/${project.id}`} key={project.id}>
                <div className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className="h-10 w-10 rounded-lg flex items-center justify-center text-xl shrink-0"
                      style={{ background: `linear-gradient(135deg, ${project.thumbnail}, transparent)` }}
                    >
                      {project.type === "ANIME" ? "⚡" : project.type === "VIDEO" ? "🎬" : "🎨"}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-white truncate group-hover:text-violet-400 transition-colors">
                          {project.title}
                        </span>
                        <Badge variant={statusColors[project.status] || "default"}>
                          {project.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-[var(--muted-fg)] truncate max-w-lg mt-0.5">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 shrink-0 text-xs text-[var(--muted-fg)]">
                    <span className="hidden sm:inline-flex items-center gap-1">
                      {getProjectIcon(project.type)}
                      {project.type}
                    </span>
                    <span className="hidden md:inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {project.updatedAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Film className="h-3.5 w-3.5" />
                      {project.fileCount} files
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => handleDelete(project.id, e)}
                        className="p-1.5 rounded hover:bg-red-500/10 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
