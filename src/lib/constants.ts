import {
  LayoutDashboard,
  FolderKanban,
  BarChart3,
  Calendar,
  Upload,
  Bell,
  Settings,
  Sparkles,
  Users,
  Briefcase,
  Shield,
  Palette,
  type LucideIcon,
} from "lucide-react";

// ─── Navigation ─────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export const dashboardNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { label: "AI Assistant", href: "/dashboard/ai-assistant", icon: Sparkles, badge: "AI" },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "Schedule", href: "/dashboard/schedule", icon: Calendar },
  { label: "Portfolio", href: "/dashboard/portfolio", icon: Palette },
  { label: "Uploads", href: "/dashboard/uploads", icon: Upload },
  { label: "Team", href: "/dashboard/team", icon: Users },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export const adminNav: NavItem[] = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Moderation", href: "/admin/moderation", icon: Shield },
  { label: "Reports", href: "/admin/reports", icon: Briefcase },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

// ─── Landing Page Features ──────────────────────────────────

export const features = [
  {
    title: "AI-Powered Editing",
    description: "Get intelligent suggestions, auto-captions, and creative ideas powered by cutting-edge AI models.",
    icon: "✦",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    title: "Project Management",
    description: "Organize your editing projects with powerful tools, timelines, and version control.",
    icon: "◈",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Portfolio Showcase",
    description: "Create stunning public portfolios to showcase your best work and attract clients.",
    icon: "◇",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    title: "Team Collaboration",
    description: "Work together in real-time with shared projects, comments, and task boards.",
    icon: "⬡",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Content Calendar",
    description: "Schedule and manage your content across all platforms from a single dashboard.",
    icon: "◉",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Deep Analytics",
    description: "Track performance, engagement, and growth with beautiful visual dashboards.",
    icon: "⬢",
    gradient: "from-indigo-500 to-violet-500",
  },
];

// ─── Pricing ────────────────────────────────────────────────

export const pricingPlans = [
  {
    name: "Starter",
    price: { monthly: 0, yearly: 0 },
    description: "Perfect for getting started",
    features: [
      "3 active projects",
      "1 GB storage",
      "Basic AI suggestions",
      "Public portfolio",
      "Community support",
    ],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Pro",
    price: { monthly: 19, yearly: 190 },
    description: "For serious creators",
    features: [
      "Unlimited projects",
      "50 GB storage",
      "Advanced AI assistant",
      "Custom portfolio themes",
      "Team collaboration (5 members)",
      "Priority support",
      "Analytics dashboard",
      "Content scheduler",
    ],
    cta: "Start Pro Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: { monthly: 49, yearly: 490 },
    description: "For studios and agencies",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Custom AI models",
      "White-label portfolios",
      "Unlimited team members",
      "Dedicated support",
      "API access",
      "Custom integrations",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

// ─── Testimonials ───────────────────────────────────────────

export const testimonials = [
  {
    name: "Aria Chen",
    role: "Anime Editor",
    avatar: "/images/avatar-1.jpg",
    content: "NOXIR Studio completely transformed my workflow. The AI suggestions are eerily good at understanding what I'm trying to create.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Video Producer",
    avatar: "/images/avatar-2.jpg",
    content: "The team collaboration features are incredible. We shipped our last project 3x faster than before.",
    rating: 5,
  },
  {
    name: "Yuki Tanaka",
    role: "Motion Designer",
    avatar: "/images/avatar-3.jpg",
    content: "My portfolio on NOXIR has gotten me more freelance clients than any other platform. The customization is unmatched.",
    rating: 5,
  },
  {
    name: "Sofia Rodriguez",
    role: "Content Creator",
    avatar: "/images/avatar-4.jpg",
    content: "The content scheduler and analytics changed how I plan my releases. I can see exactly what works and when.",
    rating: 4,
  },
  {
    name: "Jake Morrison",
    role: "VFX Artist",
    avatar: "/images/avatar-5.jpg",
    content: "Finally a platform that understands creators. The project management tools feel like they were built by someone who actually edits.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "YouTuber",
    avatar: "/images/avatar-6.jpg",
    content: "NOXIR's AI assistant helped me generate caption hooks that doubled my engagement. This is the future.",
    rating: 5,
  },
];

// ─── FAQ ────────────────────────────────────────────────────

export const faqItems = [
  {
    question: "What is NOXIR Studio?",
    answer: "NOXIR Studio is an AI-powered creator platform designed for video editors, anime editors, and digital creators. It combines project management, AI-assisted editing, portfolio showcasing, and team collaboration into one beautiful platform.",
  },
  {
    question: "Is the AI assistant actually useful for editing?",
    answer: "Absolutely. Our AI understands editing concepts, can suggest transitions, generate caption hooks, recommend music, and even help plan your content calendar. It's trained specifically for creator workflows.",
  },
  {
    question: "Can I use NOXIR Studio for free?",
    answer: "Yes! Our Starter plan is completely free and includes 3 active projects, 1 GB storage, basic AI suggestions, and a public portfolio. Upgrade to Pro or Enterprise for unlimited features.",
  },
  {
    question: "How does team collaboration work?",
    answer: "Create a team workspace, invite members with different roles (Admin, Member), share projects, assign tasks on a Kanban board, leave comments, and track activity — all in real-time.",
  },
  {
    question: "Can I customize my portfolio?",
    answer: "Yes! Choose from multiple themes (dark, light, neon, minimal), set custom accent colors, add your bio and social links, and even use a custom URL slug.",
  },
  {
    question: "What file formats are supported?",
    answer: "We support all major video formats (MP4, MOV, AVI, MKV), image formats (JPG, PNG, WebP, GIF), and audio formats (MP3, WAV, AAC). Maximum file size depends on your plan.",
  },
  {
    question: "Is my data secure?",
    answer: "We use industry-standard encryption, secure authentication with JWT tokens, and your data is never shared with third parties. We also support OAuth with GitHub and Google for secure sign-in.",
  },
  {
    question: "Can I export my data?",
    answer: "Yes, you can export all your projects, portfolio, and analytics data at any time. We believe in data portability — your creative work belongs to you.",
  },
];

// ─── AI Suggestions ─────────────────────────────────────────

export const aiSuggestionCategories = [
  "Editing Tips",
  "Caption Hooks",
  "Content Ideas",
  "Anime Edit Concepts",
  "Color Grading",
  "Transition Ideas",
  "Music Recommendations",
  "Thumbnail Ideas",
];

export const aiResponses: Record<string, string[]> = {
  "Editing Tips": [
    "Try using J-cuts and L-cuts to create smoother scene transitions. Start the audio from the next scene before the visual cut — it creates a more cinematic flow that keeps viewers engaged.",
    "For dynamic energy, match your cuts to the beat of your music. Use markers on every kick and snare, then align your visual transitions to those points for a music-video feel.",
    "Speed ramping is your best friend for action sequences. Slow down at the impact moment (20-40%), then snap back to 100% or higher. It adds weight and drama to any movement.",
  ],
  "Caption Hooks": [
    "\"Nobody talks about this editing technique...\" — Start with exclusivity to trigger FOMO and curiosity. Follow with a genuinely useful tip to build trust.",
    "\"I spent 200 hours so you don't have to.\" — Quantify your effort to position yourself as the expert who's done the work. Viewers love curated knowledge.",
    "\"Stop doing this in your edits (here's why)\" — Negative hooks outperform positive ones by 2-3x. Lead with what they're doing wrong, then provide the solution.",
  ],
  "Content Ideas": [
    "Create a 'Before vs After' editing breakdown series. Show raw footage, then your edited version, and walk through every decision you made. Creators love learning from real projects.",
    "Start a '60-second tutorial' series where you teach one editing technique per video. Short-form content with high value is extremely shareable and builds your audience fast.",
    "Do a 'recreating famous movie scenes' series using stock footage. Break down the VFX, color grading, and sound design that makes iconic shots work.",
  ],
  "Anime Edit Concepts": [
    "Try the 'shatter transition' — freeze a frame, add a glass shatter effect with particles, then reveal the next scene through the broken pieces. Works beautifully with intense anime moments.",
    "Create a 'duality edit' — split screen showing the protagonist's light and dark sides simultaneously, with color grading shifting from warm to cool. Sync both sides to a bass drop.",
    "Use the 'velocity ramp montage' technique — rapid speed changes synced to lyrics, alternating between 0.1x slow-mo and 3x fast-forward with shake effects on each transition.",
  ],
  "Color Grading": [
    "For a cinematic teal-orange look: push shadows toward teal (#008080) and highlights toward warm orange (#FF8C00). Add subtle film grain at 5-10% and lower highlights by 20%.",
    "Anime-style color grading: Increase saturation by 30%, add a slight blue tint to shadows, warm up skin tones, and use a soft glow effect on highlights. Finish with a subtle vignette.",
    "For moody dark edits: Crush the blacks (lift minimum to 5-10), desaturate by 20%, shift white balance cooler by 500K, and add a subtle blue/purple tint to midtones.",
  ],
  "Transition Ideas": [
    "The 'whip pan' digital transition: Add motion blur, slide the current frame off-screen at 200% speed, hold 2-3 black frames, then slide the new scene in from the opposite direction.",
    "Mask wipe using subject movement: Track a moving object or person across the frame and use their path as a mask transition to reveal the next scene. Seamless and professional.",
    "Glitch transition: Add RGB split (offset R,G,B channels by 10-20px), screen shake, and quick black flashes for 8-12 frames. Perfect for high-energy edits and AMVs.",
  ],
  "Music Recommendations": [
    "For emotional anime edits, try artists like Nujabes, DJ Okawari, or Uyama Hiroto. Lo-fi hip-hop with jazz elements pairs beautifully with slice-of-life and melancholic scenes.",
    "For high-energy edits: Phonk music (KORDHELL, DVRST) for car/action edits, Hyperpop (100 gecs, A.G. Cook) for chaotic edits, or Drum & Bass for fast-paced montages.",
    "Royalty-free gems: check Epidemic Sound's 'Cinematic' and 'Electronic' categories. Filter by BPM (120-140 for energetic, 60-80 for emotional) to find tracks that match your edit's pacing.",
  ],
  "Thumbnail Ideas": [
    "Use the 'contrast technique': Place your subject against a highly contrasting background. Add a 3px colored outline around the subject, use bold text (max 4 words), and add a subtle drop shadow.",
    "The 'reaction face' formula: Capture or recreate an exaggerated expression, add zoom blur on the background, include one emoji that matches the emotion, and use a bright accent color bar.",
    "Minimalist thumbnail: Dark background, single centered subject with dramatic lighting, one word in large bold font. Less is more — high contrast thumbnails perform best in feeds.",
  ],
};

// ─── Keyboard Shortcuts ─────────────────────────────────────

export const keyboardShortcuts = [
  { keys: ["⌘", "K"], description: "Open command palette" },
  { keys: ["⌘", "N"], description: "New project" },
  { keys: ["⌘", "S"], description: "Save changes" },
  { keys: ["⌘", "/"], description: "Toggle sidebar" },
  { keys: ["⌘", "B"], description: "Toggle AI assistant" },
  { keys: ["⌘", "J"], description: "Toggle notifications" },
  { keys: ["?"], description: "Show keyboard shortcuts" },
];

// ─── Platform Options ───────────────────────────────────────

export const platforms = [
  { value: "YOUTUBE", label: "YouTube", color: "#FF0000" },
  { value: "TIKTOK", label: "TikTok", color: "#00F2EA" },
  { value: "INSTAGRAM", label: "Instagram", color: "#E4405F" },
  { value: "TWITTER", label: "Twitter/X", color: "#1DA1F2" },
  { value: "OTHER", label: "Other", color: "#6B7280" },
];
