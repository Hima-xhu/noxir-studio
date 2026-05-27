"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  UserCheck,
  UserX,
  Shield,
  Eye,
  Trash2,
  Lock
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";

const initialUsersList = [
  { id: "usr_1", name: "Alex Creator", email: "alex@noxir.studio", role: "CREATOR", projectsCount: 6, joined: "May 01, 2026", status: "Active" },
  { id: "usr_2", name: "Marcus Johnson", email: "marcus@noxir.studio", role: "CREATOR", projectsCount: 15, joined: "May 24, 2026", status: "Active" },
  { id: "usr_3", name: "Sarah Connor", email: "sarah@noxir.studio", role: "CREATOR", projectsCount: 3, joined: "May 25, 2026", status: "Suspended" },
  { id: "usr_4", name: "Kenji Sato", email: "kenji@noxir.studio", role: "CREATOR", projectsCount: 8, joined: "May 26, 2026", status: "Active" },
  { id: "usr_5", name: "Bob Johnson", email: "bob@example.com", role: "ADMIN", projectsCount: 0, joined: "May 10, 2026", status: "Active" },
  { id: "usr_6", name: "John Doe", email: "john@example.com", role: "CREATOR", projectsCount: 1, joined: "May 27, 2026", status: "Active" },
  { id: "usr_7", name: "Alice Smith", email: "alice@example.com", role: "CREATOR", projectsCount: 4, joined: "May 27, 2026", status: "Active" }
];

export default function UsersAdminPage() {
  const [users, setUsers] = useState(initialUsersList);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL"); // ALL, ADMIN, CREATOR
  const [statusFilter, setStatusFilter] = useState("ALL"); // ALL, Active, Suspended

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || 
                            u.email.toLowerCase().includes(search.toLowerCase());
      const matchesRole = roleFilter === "ALL" || u.role === roleFilter;
      const matchesStatus = statusFilter === "ALL" || u.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const handleToggleStatus = (id: string) => {
    setUsers(users.map(u => 
      u.id === id 
        ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" } 
        : u
    ));
  };

  const handleMakeAdmin = (id: string) => {
    setUsers(users.map(u => 
      u.id === id 
        ? { ...u, role: u.role === "ADMIN" ? "CREATOR" : "ADMIN" } 
        : u
    ));
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">User Management</h1>
        <p className="text-[var(--muted-fg)] mt-1">Review accounts, assign system roles, and apply suspensions</p>
      </div>

      {/* Filter panel */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-[var(--surface)] p-4 rounded-2xl border border-[var(--border-color)]">
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
          <input
            type="text"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-4 text-xs font-semibold text-white">
          {/* Role selector */}
          <div className="flex items-center gap-2">
            <span className="text-[var(--muted-fg)]">Role:</span>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-1.5 px-3 text-white focus:outline-none focus:border-violet-500 transition-all"
            >
              <option value="ALL">All Roles</option>
              <option value="ADMIN">Admin</option>
              <option value="CREATOR">Creator</option>
            </select>
          </div>

          {/* Status selector */}
          <div className="flex items-center gap-2">
            <span className="text-[var(--muted-fg)]">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-1.5 px-3 text-white focus:outline-none focus:border-violet-500 transition-all"
            >
              <option value="ALL">All Status</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users table */}
      <Card className="overflow-hidden bg-[var(--surface)] border border-[var(--border-color)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--background)] text-[var(--muted-fg)] font-bold uppercase tracking-wider">
                <th className="p-4">User</th>
                <th className="p-4">System Role</th>
                <th className="p-4">Projects Count</th>
                <th className="p-4">Joined Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-white/5 transition-colors">
                  
                  {/* User Profile Info */}
                  <td className="p-4 flex items-center gap-3">
                    <Avatar name={u.name} size="sm" />
                    <div>
                      <span className="font-semibold text-white block">{u.name}</span>
                      <span className="text-[10px] text-[var(--muted-fg)] block mt-0.5">{u.email}</span>
                    </div>
                  </td>

                  {/* System Role */}
                  <td className="p-4">
                    <Badge variant={u.role === "ADMIN" ? "purple" : "default"}>{u.role}</Badge>
                  </td>

                  {/* Projects */}
                  <td className="p-4 font-semibold text-white">{u.projectsCount}</td>

                  {/* Joined Date */}
                  <td className="p-4 text-[var(--muted-fg)]">{u.joined}</td>

                  {/* Status */}
                  <td className="p-4">
                    <Badge variant={u.status === "Active" ? "success" : "danger"}>{u.status}</Badge>
                  </td>

                  {/* Actions buttons */}
                  <td className="p-4 text-right space-x-2 whitespace-nowrap">
                    <button
                      onClick={() => handleMakeAdmin(u.id)}
                      className="px-2.5 py-1.5 rounded-lg border border-[var(--border-color)] hover:border-red-500/30 text-white font-semibold hover:bg-red-500/5 transition-all"
                    >
                      Toggle Admin
                    </button>
                    <button
                      onClick={() => handleToggleStatus(u.id)}
                      className={`px-2.5 py-1.5 rounded-lg font-semibold border transition-all ${
                        u.status === "Active"
                          ? "border-red-500/20 text-red-400 hover:bg-red-500/10"
                          : "border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10"
                      }`}
                    >
                      {u.status === "Active" ? "Suspend" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[var(--muted-fg)] font-semibold">
                    No users found matching search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
