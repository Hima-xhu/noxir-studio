"use client";

import { useState } from "react";
import { useAppStore } from "@/stores/app-store";
import {
  User,
  Mail,
  Lock,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Bell,
  ShieldAlert,
  Trash2,
  Save,
  Check
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Switch from "@/components/ui/Switch";
import Avatar from "@/components/ui/Avatar";

export default function SettingsPage() {
  const { theme, toggleTheme, soundEnabled, toggleSound } = useAppStore();
  const [profile, setProfile] = useState({
    name: "Alex Creator",
    email: "alex@noxir.studio",
    bio: "Next-gen video editor specializing in high-energy anime montages and futuristic visual storytelling."
  });
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: ""
  });
  const [notifications, setNotifications] = useState({
    projectUpdates: true,
    teamMessages: true,
    marketing: false
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setTimeout(() => {
      setSavingProfile(false);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }, 1200);
  };

  const handleDeleteAccount = () => {
    if (confirm("WARNING: Are you absolutely sure you want to delete your account? This action is permanent and all your projects, assets, and teams will be deleted forever.")) {
      alert("Account deletion request submitted.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Title block */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
        <p className="text-[var(--muted-fg)] mt-1">Manage your account settings, preferences, and workspace config</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Side: Navigation Quick Links */}
        <div className="space-y-4">
          <Card className="p-4 bg-[var(--surface)] border border-[var(--border-color)]">
            <nav className="flex flex-col gap-1 text-sm font-semibold">
              <a href="#profile" className="px-3.5 py-2.5 rounded-xl bg-violet-500/10 text-violet-400 transition-all">
                Profile Settings
              </a>
              <a href="#preferences" className="px-3.5 py-2.5 rounded-xl text-[var(--muted-fg)] hover:text-white hover:bg-white/5 transition-all">
                Preferences
              </a>
              <a href="#security" className="px-3.5 py-2.5 rounded-xl text-[var(--muted-fg)] hover:text-white hover:bg-white/5 transition-all">
                Security & Password
              </a>
              <a href="#notifications" className="px-3.5 py-2.5 rounded-xl text-[var(--muted-fg)] hover:text-white hover:bg-white/5 transition-all">
                Notifications
              </a>
              <a href="#danger-zone" className="px-3.5 py-2.5 rounded-xl text-red-400 hover:bg-red-500/5 transition-all">
                Danger Zone
              </a>
            </nav>
          </Card>
        </div>

        {/* Right Side: Settings Forms */}
        <div className="md:col-span-2 space-y-8">
          
          {/* Profile Section */}
          <section id="profile" className="scroll-mt-6">
            <Card className="p-6 bg-[var(--surface)] border border-[var(--border-color)] space-y-6">
              <div className="border-b border-[var(--border-color)] pb-4">
                <h3 className="text-lg font-semibold text-white">Profile Settings</h3>
                <p className="text-xs text-[var(--muted-fg)] mt-0.5">Update your personal details and public biography</p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="flex flex-col sm:flex-row items-center gap-6 pb-4">
                  <Avatar name={profile.name} size="lg" status="online" />
                  <div className="space-y-1.5 text-center sm:text-left">
                    <h4 className="font-semibold text-sm text-white">Profile Avatar</h4>
                    <p className="text-xs text-[var(--muted-fg)]">PNG, JPG up to 5MB. Auto-generated initials as fallback.</p>
                    <div className="flex gap-2 justify-center sm:justify-start mt-2">
                      <Button variant="secondary" size="sm">Upload Image</Button>
                      <Button variant="ghost" size="sm">Remove</Button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Biography</label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    className="w-full bg-[var(--background)] border border-[var(--border-color)] rounded-xl p-4 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors h-24 resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  {savedSuccess && (
                    <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                      <Check className="h-4 w-4" />
                      Changes saved!
                    </span>
                  )}
                  <Button variant="gradient" size="sm" type="submit" loading={savingProfile}>
                    Save Profile
                  </Button>
                </div>
              </form>
            </Card>
          </section>

          {/* Preferences Section */}
          <section id="preferences" className="scroll-mt-6">
            <Card className="p-6 bg-[var(--surface)] border border-[var(--border-color)] space-y-6">
              <div className="border-b border-[var(--border-color)] pb-4">
                <h3 className="text-lg font-semibold text-white">System Preferences</h3>
                <p className="text-xs text-[var(--muted-fg)] mt-0.5">Customize theme options and audio behaviors</p>
              </div>

              <div className="space-y-6">
                {/* Theme Switch */}
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-sm font-medium text-white block">Theme Mode</span>
                    <span className="text-xs text-[var(--muted-fg)]">
                      Switch between dark cyberpunk theme and clean light theme
                    </span>
                  </div>
                  <div className="flex bg-[var(--background)] p-1 rounded-xl border border-[var(--border-color)]">
                    <button
                      onClick={() => theme === "light" && toggleTheme()}
                      className={`p-1.5 rounded-lg transition-all ${
                        theme === "dark" ? "bg-violet-600 text-white" : "text-[var(--muted-fg)] hover:text-white"
                      }`}
                    >
                      <Moon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => theme === "dark" && toggleTheme()}
                      className={`p-1.5 rounded-lg transition-all ${
                        theme === "light" ? "bg-violet-600 text-white" : "text-[var(--muted-fg)] hover:text-white"
                      }`}
                    >
                      <Sun className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Sound FX Switch */}
                <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-6">
                  <div className="space-y-0.5">
                    <span className="text-sm font-medium text-white block">Sound Effects</span>
                    <span className="text-xs text-[var(--muted-fg)]">
                      Play futuristic UI sounds on hover and click interactions
                    </span>
                  </div>
                  <Switch
                    checked={soundEnabled}
                    onChange={toggleSound}
                    label=""
                  />
                </div>
              </div>
            </Card>
          </section>

          {/* Security Section */}
          <section id="security" className="scroll-mt-6">
            <Card className="p-6 bg-[var(--surface)] border border-[var(--border-color)] space-y-6">
              <div className="border-b border-[var(--border-color)] pb-4">
                <h3 className="text-lg font-semibold text-white">Security & Password</h3>
                <p className="text-xs text-[var(--muted-fg)] mt-0.5">Change your account password and enhance security</p>
              </div>

              <div className="space-y-4">
                <Input
                  label="Current Password"
                  type="password"
                  value={passwords.current}
                  onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="New Password"
                    type="password"
                    value={passwords.new}
                    onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                  />
                  <Input
                    label="Confirm New Password"
                    type="password"
                    value={passwords.confirm}
                    onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                  />
                </div>
                <div className="flex justify-end pt-2">
                  <Button variant="secondary" size="sm">Update Password</Button>
                </div>
              </div>
            </Card>
          </section>

          {/* Notifications config */}
          <section id="notifications" className="scroll-mt-6">
            <Card className="p-6 bg-[var(--surface)] border border-[var(--border-color)] space-y-6">
              <div className="border-b border-[var(--border-color)] pb-4">
                <h3 className="text-lg font-semibold text-white">Notification Settings</h3>
                <p className="text-xs text-[var(--muted-fg)] mt-0.5">Configure what alerts and notifications you receive</p>
              </div>

              <div className="space-y-4">
                <Switch
                  checked={notifications.projectUpdates}
                  onChange={(val) => setNotifications({ ...notifications, projectUpdates: val })}
                  label="Project Status Updates"
                  description="Notify when exports are complete or assets are uploaded"
                />
                <Switch
                  checked={notifications.teamMessages}
                  onChange={(val) => setNotifications({ ...notifications, teamMessages: val })}
                  label="Team Chat & Comments"
                  description="Notify when team members comment on projects or tag you"
                />
                <Switch
                  checked={notifications.marketing}
                  onChange={(val) => setNotifications({ ...notifications, marketing: val })}
                  label="Product updates & features"
                  description="Receive newsletter and product launch details"
                />
              </div>
            </Card>
          </section>

          {/* Danger Zone */}
          <section id="danger-zone" className="scroll-mt-6">
            <Card className="p-6 bg-[var(--surface)] border-red-500/20 bg-red-500/[0.02] space-y-6">
              <div className="border-b border-red-500/10 pb-4">
                <h3 className="text-lg font-semibold text-red-400">Danger Zone</h3>
                <p className="text-xs text-red-500/70 mt-0.5">Irreversible actions relating to your account status</p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-sm font-semibold text-white block">Delete Account Permanently</span>
                  <span className="text-xs text-red-500/70">
                    This will delete all projects, rendering files, teams, and metadata immediately.
                  </span>
                </div>
                <Button variant="danger" size="sm" onClick={handleDeleteAccount}>
                  Delete Account
                </Button>
              </div>
            </Card>
          </section>

        </div>
      </div>
    </div>
  );
}
