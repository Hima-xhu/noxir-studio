"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Edit2,
  Plus,
  Film,
  Image as ImageIcon,
  Music,
  Globe,
  Lock,
  Eye,
  Trash2,
  Check
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";

const initialPortfolioItems = [
  {
    id: "port_1",
    title: "Gogo vs Sukuna Epic Edit",
    type: "VIDEO",
    tags: ["anime", "velocity", "glow"],
    thumbnail: "rgba(124,58,237,0.2)",
    views: 450,
    likes: 89
  },
  {
    id: "port_2",
    title: "Cyberpunk Glitch Intros",
    type: "MOTION",
    tags: ["cyberpunk", "glitch", "sound-fx"],
    thumbnail: "rgba(236,72,153,0.2)",
    views: 890,
    likes: 210
  },
  {
    id: "port_3",
    title: "Minimal Lower-Third Pack",
    type: "DESIGN",
    tags: ["clean", "minimal", "lower-thirds"],
    thumbnail: "rgba(59,130,246,0.2)",
    views: 120,
    likes: 34
  },
  {
    id: "port_4",
    title: "Demon Slayer Zenitsu Speed ramp",
    type: "VIDEO",
    tags: ["velocity", "cc", "sound-fx"],
    thumbnail: "rgba(245,158,11,0.2)",
    views: 1240,
    likes: 380
  }
];

export default function PortfolioPage() {
  const [items, setItems] = useState(initialPortfolioItems);
  const [portfolioMeta, setPortfolioMeta] = useState({
    title: "Alex Creator's Showreel",
    theme: "CYBERPUNK_DARK",
    visibility: "PUBLIC"
  });

  const [isEditingMeta, setIsEditingMeta] = useState(false);
  const [metaForm, setMetaForm] = useState({ ...portfolioMeta });
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({ title: "", type: "VIDEO", tags: "" });

  const handleSaveMeta = (e: React.FormEvent) => {
    e.preventDefault();
    setPortfolioMeta(metaForm);
    setIsEditingMeta(false);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title.trim()) return;

    const tagsArray = newItem.tags
      .split(",")
      .map(t => t.trim())
      .filter(Boolean);

    const item = {
      id: `port_${Date.now()}`,
      title: newItem.title,
      type: newItem.type,
      tags: tagsArray,
      thumbnail: "rgba(139,92,246,0.2)",
      views: 0,
      likes: 0
    };

    setItems([...items, item]);
    setNewItem({ title: "", type: "VIDEO", tags: "" });
    setShowAddForm(false);
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const getMediaIcon = (type: string) => {
    switch (type) {
      case "VIDEO":
        return <Film className="h-4 w-4 text-violet-400" />;
      case "AUDIO":
        return <Music className="h-4 w-4 text-pink-400" />;
      default:
        return <ImageIcon className="h-4 w-4 text-blue-400" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Title block */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Portfolio Manager</h1>
          <p className="text-[var(--muted-fg)] mt-1">Showcase your edits, assets, and showreels in a public space</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" icon={<ExternalLink className="h-4 w-4" />}>
            View Public Page
          </Button>
          <Button variant="gradient" size="sm" icon={<Plus className="h-4 w-4" />} onClick={() => setShowAddForm(true)}>
            Add Portfolio Item
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Portfolio Config Preview */}
        <div className="space-y-6">
          <Card className="p-6 bg-[var(--surface)] border border-[var(--border-color)] space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-color)]">
              <h3 className="font-semibold text-white">General Config</h3>
              {!isEditingMeta && (
                <button
                  onClick={() => {
                    setMetaForm({ ...portfolioMeta });
                    setIsEditingMeta(true);
                  }}
                  className="p-1 rounded hover:bg-white/5 text-violet-400 hover:text-violet-300"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
              )}
            </div>

            {isEditingMeta ? (
              <form onSubmit={handleSaveMeta} className="space-y-4">
                <Input
                  label="Portfolio Title"
                  value={metaForm.title}
                  onChange={(e) => setMetaForm({ ...metaForm, title: e.target.value })}
                />
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--muted-fg)]">Accent Theme</label>
                  <select
                    value={metaForm.theme}
                    onChange={(e) => setMetaForm({ ...metaForm, theme: e.target.value })}
                    className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    <option value="CYBERPUNK_DARK">Cyberpunk Dark</option>
                    <option value="NEON_VIOLET">Neon Violet</option>
                    <option value="MINIMAL_GRAY">Minimalist Dark</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--muted-fg)]">Visibility</label>
                  <select
                    value={metaForm.visibility}
                    onChange={(e) => setMetaForm({ ...metaForm, visibility: e.target.value })}
                    className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    <option value="PUBLIC">Public (Visible to everyone)</option>
                    <option value="PRIVATE">Private (Invite only)</option>
                  </select>
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <Button variant="secondary" size="sm" type="button" onClick={() => setIsEditingMeta(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" size="sm" type="submit">
                    Save Changes
                  </Button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div>
                  <span className="text-xs text-[var(--muted-fg)]">Portfolio Title</span>
                  <p className="text-white font-semibold mt-0.5">{portfolioMeta.title}</p>
                </div>

                <div>
                  <span className="text-xs text-[var(--muted-fg)]">Selected Theme</span>
                  <p className="text-white font-medium mt-0.5 text-sm uppercase tracking-wider">{portfolioMeta.theme.replace("_", " ")}</p>
                </div>

                <div>
                  <span className="text-xs text-[var(--muted-fg)]">Visibility Status</span>
                  <div className="flex items-center gap-1.5 mt-1">
                    {portfolioMeta.visibility === "PUBLIC" ? (
                      <Badge variant="success">
                        <Globe className="h-3 w-3 mr-1 inline" />
                        Public
                      </Badge>
                    ) : (
                      <Badge variant="default">
                        <Lock className="h-3 w-3 mr-1 inline" />
                        Private
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-color)] grid grid-cols-2 gap-4 text-center">
                  <div className="bg-[var(--background)] p-3 rounded-xl border border-[var(--border-color)]">
                    <span className="text-xs text-[var(--muted-fg)]">Items</span>
                    <span className="text-xl font-bold text-white block mt-0.5">{items.length}</span>
                  </div>
                  <div className="bg-[var(--background)] p-3 rounded-xl border border-[var(--border-color)]">
                    <span className="text-xs text-[var(--muted-fg)]">Total Views</span>
                    <span className="text-xl font-bold text-white block mt-0.5">2.7K</span>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Right column: Items grid */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="font-semibold text-white">Portfolio Items</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {items.map((item) => (
              <Card key={item.id} className="hoverable group overflow-hidden flex flex-col justify-between h-full bg-[var(--surface)] border border-[var(--border-color)]">
                
                {/* Media preview */}
                <div
                  className="h-36 rounded-t-xl flex items-center justify-center text-4xl relative group-hover:scale-[1.02] transition-transform duration-300"
                  style={{ background: `linear-gradient(135deg, ${item.thumbnail}, transparent)` }}
                >
                  {item.type === "VIDEO" ? "🎬" : "✨"}
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-[10px] font-semibold text-white flex items-center gap-1.5">
                    {getMediaIcon(item.type)}
                    {item.type}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="font-semibold text-white text-sm group-hover:text-violet-400 transition-colors truncate">
                      {item.title}
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {item.tags.map((tag) => (
                        <span key={tag} className="text-[9px] font-bold text-violet-400 bg-violet-500/5 px-2 py-0.5 rounded-full border border-violet-500/10">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[var(--border-color)] text-[10px] text-[var(--muted-fg)]">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        {item.views}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="p-1 rounded text-zinc-500 hover:text-red-400 hover:bg-red-500/5 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

              </Card>
            ))}
          </div>

          {items.length === 0 && (
            <Card className="p-12 text-center border-dashed">
              <span className="text-[var(--muted-fg)] text-sm">Your portfolio is currently empty. Click &quot;Add Portfolio Item&quot; to begin building your public page!</span>
            </Card>
          )}
        </div>
      </div>

      {/* Overlay Modal for adding portfolio item */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-xl space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Add Portfolio Item</h3>
            <form onSubmit={handleAddItem} className="space-y-4">
              
              <Input
                label="Item Title"
                placeholder="e.g. Neon Horizon Showcase"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--muted-fg)]">Media Format</label>
                  <select
                    value={newItem.type}
                    onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                    className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    <option value="VIDEO">Video Edit</option>
                    <option value="MOTION">Motion Graphics</option>
                    <option value="DESIGN">Design Asset</option>
                  </select>
                </div>
              </div>

              <Input
                label="Tags"
                placeholder="e.g. anime, glitch, render"
                value={newItem.tags}
                onChange={(e) => setNewItem({ ...newItem, tags: e.target.value })}
              />
              <p className="text-[10px] text-[var(--muted-fg)] -mt-2">Separate tags with commas</p>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="secondary" size="sm" type="button" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  Add Item
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
