"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UploadCloud,
  FileVideo,
  Music,
  Image as ImageIcon,
  FileText,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Film
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Progress from "@/components/ui/Progress";

const initialUploads = [
  {
    id: "up_1",
    name: "Jujutsu_Kaisen_Gojo_Vs_Sukuna_1080p.mp4",
    type: "VIDEO",
    size: "482 MB",
    status: "COMPLETED",
    progress: 100,
    date: "2 hours ago"
  },
  {
    id: "up_2",
    name: "Phonk_Beat_Hyperpop_Mix_128kbps.mp3",
    type: "AUDIO",
    size: "8.4 MB",
    status: "COMPLETED",
    progress: 100,
    date: "4 hours ago"
  },
  {
    id: "up_3",
    name: "Cyberpunk_Overlay_Assets_ChromaGreen.mp4",
    type: "VIDEO",
    size: "1.2 GB",
    status: "UPLOADING",
    progress: 42,
    date: "Just now"
  },
  {
    id: "up_4",
    name: "Speed_Ramp_Overlay_Preset.prfpset",
    type: "DOCUMENT",
    size: "154 KB",
    status: "COMPLETED",
    progress: 100,
    date: "1 day ago"
  },
  {
    id: "up_5",
    name: "Thumbnail_Mockup_V4_Final.png",
    type: "IMAGE",
    size: "12.8 MB",
    status: "FAILED",
    progress: 80,
    date: "2 days ago"
  }
];

export default function UploadsPage() {
  const [uploads, setUploads] = useState(initialUploads);
  const [dragOver, setDragOver] = useState(false);

  const getFileIcon = (type: string) => {
    switch (type) {
      case "VIDEO":
        return <FileVideo className="h-5 w-5 text-violet-400" />;
      case "AUDIO":
        return <Music className="h-5 w-5 text-pink-400" />;
      case "IMAGE":
        return <ImageIcon className="h-5 w-5 text-blue-400" />;
      default:
        return <FileText className="h-5 w-5 text-zinc-400" />;
    }
  };

  const handleDelete = (id: string) => {
    setUploads(uploads.filter(up => up.id !== id));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    // Create a mock upload item
    const file = e.dataTransfer.files[0];
    if (!file) return;

    const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);
    const mockFile = {
      id: `up_${Date.now()}`,
      name: file.name,
      type: file.type.startsWith("video/")
        ? "VIDEO"
        : file.type.startsWith("audio/")
        ? "AUDIO"
        : file.type.startsWith("image/")
        ? "IMAGE"
        : "DOCUMENT",
      size: `${sizeInMB} MB`,
      status: "UPLOADING",
      progress: 0,
      date: "Just now"
    };

    setUploads([mockFile, ...uploads]);

    // Simulate upload progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      setUploads(prevUploads =>
        prevUploads.map(up =>
          up.id === mockFile.id
            ? {
                ...up,
                progress: currentProgress,
                status: currentProgress >= 100 ? "COMPLETED" : "UPLOADING"
              }
            : up
        )
      );
      if (currentProgress >= 100) clearInterval(interval);
    }, 400);
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Upload Manager</h1>
        <p className="text-[var(--muted-fg)] mt-1">Upload and organize raw clips, audio, and visual assets</p>
      </div>

      {/* Drag & Drop Area */}
      <motion.div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        animate={{
          borderColor: dragOver ? "rgba(124,58,237,0.8)" : "rgba(255,255,255,0.1)",
          backgroundColor: dragOver ? "rgba(124,58,237,0.05)" : "transparent"
        }}
        className="border-2 border-dashed border-[var(--border-color)] rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-colors relative"
      >
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              const file = e.target.files[0];
              const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);
              const mockFile = {
                id: `up_${Date.now()}`,
                name: file.name,
                type: file.type.startsWith("video/") ? "VIDEO" : "DOCUMENT",
                size: `${sizeInMB} MB`,
                status: "COMPLETED",
                progress: 100,
                date: "Just now"
              };
              setUploads([mockFile, ...uploads]);
            }
          }}
        />
        <div className="h-12 w-12 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-4">
          <UploadCloud className="h-6 w-6 text-violet-400" />
        </div>
        <h3 className="text-lg font-semibold text-white">Drag and drop assets here</h3>
        <p className="text-[var(--muted-fg)] mt-1 text-sm max-w-xs">
          Support mp4, mkv, mp3, png, jpeg, and preset files up to 2GB.
        </p>
        <span className="text-xs text-violet-400 font-semibold mt-4 block hover:underline">
          Or browse files from your computer
        </span>
      </motion.div>

      {/* Uploads list */}
      <div className="space-y-4">
        <h3 className="font-semibold text-white">Recent Uploads</h3>

        <Card className="overflow-hidden bg-[var(--surface)] border border-[var(--border-color)]">
          <div className="divide-y divide-[var(--border-color)]">
            <AnimatePresence initial={false}>
              {uploads.map((upload) => (
                <motion.div
                  layout
                  key={upload.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="h-10 w-10 rounded-xl bg-[var(--background)] flex items-center justify-center shrink-0 border border-[var(--border-color)]">
                      {getFileIcon(upload.type)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-white text-sm truncate max-w-sm md:max-w-md">
                        {upload.name}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-[var(--muted-fg)] mt-1">
                        <span>{upload.size}</span>
                        <span>•</span>
                        <span>{upload.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 justify-between md:justify-end shrink-0 w-full md:w-auto">
                    {upload.status === "UPLOADING" && (
                      <div className="w-48 flex items-center gap-3">
                        <div className="flex-1">
                          <Progress value={upload.progress} />
                        </div>
                        <span className="text-xs font-semibold text-violet-400 shrink-0">
                          {upload.progress}%
                        </span>
                      </div>
                    )}

                    {upload.status === "COMPLETED" && (
                      <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Completed
                      </span>
                    )}

                    {upload.status === "FAILED" && (
                      <span className="flex items-center gap-1.5 text-xs text-red-400 font-semibold bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">
                        <AlertCircle className="h-3.5 w-3.5" />
                        Failed
                      </span>
                    )}

                    <button
                      onClick={() => handleDelete(upload.id)}
                      className="p-2 rounded-lg text-[var(--muted-fg)] hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {uploads.length === 0 && (
              <div className="p-8 text-center text-[var(--muted-fg)] text-sm">
                No uploads yet. Drag in some clips to get started.
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
