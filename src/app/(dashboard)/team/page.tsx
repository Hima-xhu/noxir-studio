"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  FolderKanban,
  Clock,
  Plus,
  Mail,
  Trash2,
  CheckSquare,
  Sparkles,
  ChevronRight,
  TrendingUp
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import Input from "@/components/ui/Input";

// Initial mock datasets
const initialMembers = [
  { id: "mem_1", name: "Alex Creator", role: "Owner", email: "alex@noxir.studio", joined: "May 2026", status: "online" },
  { id: "mem_2", name: "Marcus Johnson", role: "Editor", email: "marcus@noxir.studio", joined: "May 24, 2026", status: "online" },
  { id: "mem_3", name: "Sarah Connor", role: "VFX Artist", email: "sarah@noxir.studio", joined: "May 25, 2026", status: "offline" },
  { id: "mem_4", name: "Kenji Sato", role: "Sound Designer", email: "kenji@noxir.studio", joined: "May 26, 2026", status: "away" }
];

const mockSharedProjects = [
  { id: "p_1", title: "Product Launch Reel", type: "VIDEO", files: 15, updated: "5 hours ago" },
  { id: "p_2", title: "Glitch Graphics Package", type: "MOTION", files: 8, updated: "1 day ago" },
  { id: "p_3", title: "Demon Slayer AMV", type: "ANIME", files: 24, updated: "2 days ago" }
];

const mockTimeline = [
  { action: "Marcus commented on 'Product Launch Reel'", time: "3 hours ago", user: "Marcus Johnson" },
  { action: "Sarah uploaded 4 VFX assets to 'Glitch Graphics Package'", time: "Yesterday", user: "Sarah Connor" },
  { action: "Kenji approved audio mixes for Scene 2", time: "Yesterday", user: "Kenji Sato" },
  { action: "Alex Creator created the workspace 'Noxir Studio Main Team'", time: "May 20, 2026", user: "Alex Creator" }
];

const initialTasks = [
  { id: "task_1", title: "Color grade intro scene", assignee: "Alex Creator", status: "TODO" },
  { id: "task_2", title: "Sync beat drops with lightning transitions", assignee: "Marcus Johnson", status: "IN_PROGRESS" },
  { id: "task_3", title: "Render lower thirds graphics templates", assignee: "Sarah Connor", status: "REVIEW" },
  { id: "task_4", title: "Finalize SFX & background audio mix", assignee: "Kenji Sato", status: "DONE" },
  { id: "task_5", title: "Gather client feedback on Draft 1", assignee: "Alex Creator", status: "TODO" }
];

export default function TeamPage() {
  const [activeTab, setActiveTab] = useState("members"); // members, projects, timeline, tasks
  const [members, setMembers] = useState(initialMembers);
  const [tasks, setTasks] = useState(initialTasks);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Editor");

  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", assignee: "Alex Creator", status: "TODO" });

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    const newMem = {
      id: `mem_${Date.now()}`,
      name: inviteEmail.split("@")[0] || "Invited User",
      role: inviteRole,
      email: inviteEmail,
      joined: "Pending...",
      status: "offline"
    };

    setMembers([...members, newMem]);
    setInviteEmail("");
    setShowInviteModal(false);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    const task = {
      id: `task_${Date.now()}`,
      title: newTask.title,
      assignee: newTask.assignee,
      status: newTask.status
    };

    setTasks([...tasks, task]);
    setNewTask({ title: "", assignee: "Alex Creator", status: "TODO" });
    setShowAddTaskModal(false);
  };

  const moveTaskStatus = (id: string, newStatus: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const statusOptions = ["TODO", "IN_PROGRESS", "REVIEW", "DONE"];

  return (
    <div className="space-y-8">
      {/* Team Header banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-gradient-to-br from-violet-600/10 to-purple-600/5 p-6 rounded-2xl border border-violet-500/20">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-violet-600 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-violet-500/20">
            N
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Noxir Studio Main Team</h1>
            <p className="text-xs text-[var(--muted-fg)] mt-0.5">Central collaboration space for core visual releases</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" icon={<Mail className="h-4 w-4" />} onClick={() => setShowInviteModal(true)}>
            Invite Member
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-[var(--surface)] p-1 rounded-xl border border-[var(--border-color)] overflow-x-auto whitespace-nowrap">
        {[
          { key: "members", label: "Members", count: members.length },
          { key: "projects", label: "Shared Projects", count: mockSharedProjects.length },
          { key: "tasks", label: "Task Board", count: tasks.length },
          { key: "timeline", label: "Activity Logs", count: null }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
              activeTab === tab.key
                ? "bg-violet-600 text-white shadow"
                : "text-[var(--muted-fg)] hover:text-white"
            }`}
          >
            {tab.label}
            {tab.count !== null && (
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                activeTab === tab.key ? "bg-white/20 text-white" : "bg-white/5 text-[var(--muted-fg)]"
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div>
        {activeTab === "members" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {members.map((member) => (
              <Card key={member.id} className="p-5 text-center flex flex-col items-center justify-between gap-4 bg-[var(--surface)] border border-[var(--border-color)]">
                <div className="flex flex-col items-center gap-3">
                  <Avatar name={member.name} size="md" status={member.status as any} />
                  <div>
                    <h4 className="font-semibold text-white text-sm">{member.name}</h4>
                    <span className="text-[10px] text-[var(--muted-fg)] block mt-0.5">{member.email}</span>
                  </div>
                </div>

                <div className="w-full pt-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs">
                  <Badge variant={member.role === "Owner" ? "purple" : "default"}>
                    {member.role}
                  </Badge>
                  <span className="text-[10px] text-[var(--muted-fg)]">Joined {member.joined}</span>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "projects" && (
          <Card className="overflow-hidden bg-[var(--surface)] border border-[var(--border-color)]">
            <div className="divide-y divide-[var(--border-color)]">
              {mockSharedProjects.map((p) => (
                <div key={p.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-[var(--background)] border border-[var(--border-color)] flex items-center justify-center rounded-xl text-lg">
                      🎬
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-white group-hover:text-violet-400 transition-all">{p.title}</h4>
                      <span className="text-[10px] text-[var(--muted-fg)] block mt-0.5">{p.type} • {p.files} files</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-[var(--muted-fg)]">
                    <span>Updated {p.updated}</span>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === "timeline" && (
          <Card className="p-6 bg-[var(--surface)] border border-[var(--border-color)] space-y-6">
            <div className="relative border-l border-[var(--border-color)] pl-6 space-y-6 ml-2">
              {mockTimeline.map((log, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-9 top-0.5 h-6 w-6 rounded-full bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                    <Clock className="h-3 w-3 text-violet-400" />
                  </span>
                  <div>
                    <p className="text-sm text-white font-medium">{log.action}</p>
                    <span className="text-[10px] text-[var(--muted-fg)] mt-1 block">{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === "tasks" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-white text-sm">Kanban Board</h3>
              <Button variant="secondary" size="sm" icon={<Plus className="h-3.5 w-3.5" />} onClick={() => setShowAddTaskModal(true)}>
                Add Task
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {statusOptions.map((status) => {
                const columnTasks = tasks.filter(t => t.status === status);
                return (
                  <div key={status} className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-4 flex flex-col gap-4 min-h-[300px]">
                    <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
                      <span className="text-xs font-bold tracking-wider text-white uppercase">{status}</span>
                      <Badge variant="purple">{columnTasks.length}</Badge>
                    </div>

                    <div className="flex-1 flex flex-col gap-3">
                      {columnTasks.map((t) => (
                        <Card key={t.id} className="p-3 bg-[var(--background)] border border-[var(--border-color)] flex flex-col gap-3 relative group">
                          <div>
                            <p className="text-xs font-semibold text-white leading-relaxed">{t.title}</p>
                            <span className="text-[10px] text-[var(--muted-fg)] mt-1.5 block">Assignee: {t.assignee}</span>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-white/5">
                            {/* Move triggers */}
                            <div className="flex items-center gap-1.5">
                              {status !== "TODO" && (
                                <button
                                  onClick={() => moveTaskStatus(t.id, statusOptions[statusOptions.indexOf(status) - 1])}
                                  className="text-[9px] font-bold text-zinc-500 hover:text-white"
                                >
                                  ◀ Back
                                </button>
                              )}
                              {status !== "DONE" && (
                                <button
                                  onClick={() => moveTaskStatus(t.id, statusOptions[statusOptions.indexOf(status) + 1])}
                                  className="text-[9px] font-bold text-violet-400 hover:text-violet-300"
                                >
                                  Next ▶
                                </button>
                              )}
                            </div>

                            <button
                              onClick={() => handleDeleteTask(t.id)}
                              className="p-1 rounded text-zinc-600 hover:text-red-400 hover:bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </Card>
                      ))}

                      {columnTasks.length === 0 && (
                        <div className="flex-1 flex items-center justify-center border border-dashed border-[var(--border-color)] rounded-xl p-4">
                          <span className="text-[10px] text-[var(--muted-fg)]">No tasks</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Invite Member Overlay */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-xl space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Invite Workspace Member</h3>
            <form onSubmit={handleSendInvite} className="space-y-4">
              <Input
                label="Email Address"
                placeholder="e.g. teammate@noxir.studio"
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                required
              />

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[var(--muted-fg)]">Workspace Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                >
                  <option value="Admin">Admin (Full Control)</option>
                  <option value="Editor">Editor (Edit & Upload)</option>
                  <option value="Viewer">Viewer (Read-only)</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="secondary" size="sm" type="button" onClick={() => setShowInviteModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  Send Invite
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Add Task Overlay */}
      {showAddTaskModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-xl space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Create Workspace Task</h3>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <Input
                label="Task Title"
                placeholder="e.g. Refine color curves on clip 3"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--muted-fg)]">Assignee</label>
                  <select
                    value={newTask.assignee}
                    onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                    className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    {members.map(m => (
                      <option key={m.id} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--muted-fg)]">Initial Status</label>
                  <select
                    value={newTask.status}
                    onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
                    className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    <option value="TODO">Todo</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="REVIEW">Review</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="secondary" size="sm" type="button" onClick={() => setShowAddTaskModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  Create Task
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
