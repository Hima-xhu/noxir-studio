// ─── User Types ─────────────────────────────────────────────

export interface User {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  bio: string | null;
  role: "CREATOR" | "ADMIN";
  theme: string;
  soundEnabled: boolean;
  onboarded: boolean;
  socials: string | null;
  preferences: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Project Types ──────────────────────────────────────────

export type ProjectStatus = "DRAFT" | "ACTIVE" | "COMPLETED" | "ARCHIVED";
export type ProjectType = "VIDEO" | "ANIME" | "MOTION" | "DESIGN";
export type FileType = "VIDEO" | "IMAGE" | "AUDIO" | "OTHER";

export interface Project {
  id: string;
  title: string;
  description: string | null;
  thumbnail: string | null;
  status: ProjectStatus;
  type: ProjectType;
  tags: string | null;
  isPublic: boolean;
  views: number;
  likes: number;
  userId: string;
  teamId: string | null;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  files?: ProjectFile[];
  _count?: { files: number; comments: number; tasks: number };
}

export interface ProjectFile {
  id: string;
  name: string;
  url: string;
  type: FileType;
  size: number;
  projectId: string;
  createdAt: Date;
}

// ─── Portfolio Types ────────────────────────────────────────

export type PortfolioTheme = "dark" | "light" | "neon" | "minimal";

export interface Portfolio {
  id: string;
  title: string;
  description: string | null;
  theme: PortfolioTheme;
  isPublic: boolean;
  customSlug: string | null;
  headerImage: string | null;
  accentColor: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  items?: PortfolioItem[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string | null;
  mediaUrl: string;
  mediaType: "IMAGE" | "VIDEO";
  tags: string | null;
  order: number;
  portfolioId: string;
  createdAt: Date;
}

// ─── Team Types ─────────────────────────────────────────────

export type TeamRole = "OWNER" | "ADMIN" | "MEMBER";
export type InviteStatus = "PENDING" | "ACCEPTED" | "DECLINED";

export interface Team {
  id: string;
  name: string;
  description: string | null;
  avatar: string | null;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
  owner?: User;
  members?: TeamMember[];
  _count?: { members: number; projects: number };
}

export interface TeamMember {
  id: string;
  role: TeamRole;
  userId: string;
  teamId: string;
  joinedAt: Date;
  user?: User;
}

export interface TeamInvite {
  id: string;
  email: string;
  role: TeamRole;
  status: InviteStatus;
  teamId: string;
  createdAt: Date;
}

// ─── Task Types ─────────────────────────────────────────────

export type TaskStatus = "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: Date | null;
  assigneeId: string | null;
  creatorId: string;
  projectId: string | null;
  teamId: string | null;
  createdAt: Date;
  updatedAt: Date;
  assignee?: User;
  creator?: User;
}

// ─── Comment Types ──────────────────────────────────────────

export interface Comment {
  id: string;
  content: string;
  userId: string;
  projectId: string;
  parentId: string | null;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  replies?: Comment[];
}

// ─── Notification Types ─────────────────────────────────────

export type NotificationType = "SYSTEM" | "PROJECT" | "TEAM" | "AI" | "COMMENT";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  link: string | null;
  userId: string;
  createdAt: Date;
}

// ─── AI Types ───────────────────────────────────────────────

export interface AIConversation {
  id: string;
  title: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  messages?: AIMessage[];
  _count?: { messages: number };
}

export interface AIMessage {
  id: string;
  role: "USER" | "ASSISTANT";
  content: string;
  conversationId: string;
  createdAt: Date;
}

// ─── Analytics Types ────────────────────────────────────────

export type MetricType = "VIEWS" | "LIKES" | "FOLLOWERS" | "ENGAGEMENT" | "UPLOADS";

export interface AnalyticsData {
  id: string;
  metric: MetricType;
  value: number;
  date: Date;
  userId: string;
}

export interface AnalyticsSummary {
  totalViews: number;
  totalLikes: number;
  totalFollowers: number;
  engagementRate: number;
  viewsTrend: number; // percentage change
  likesTrend: number;
  followersTrend: number;
  chartData: { date: string; views: number; likes: number; engagement: number }[];
}

// ─── Content Schedule Types ─────────────────────────────────

export type Platform = "YOUTUBE" | "TIKTOK" | "INSTAGRAM" | "TWITTER" | "OTHER";
export type ScheduleStatus = "SCHEDULED" | "PUBLISHED" | "CANCELLED";

export interface ContentSchedule {
  id: string;
  title: string;
  description: string | null;
  platform: Platform;
  scheduledAt: Date;
  status: ScheduleStatus;
  userId: string;
  createdAt: Date;
}

// ─── Activity Log Types ─────────────────────────────────────

export interface ActivityLog {
  id: string;
  action: string;
  details: string | null;
  userId: string;
  teamId: string | null;
  createdAt: Date;
  user?: User;
}

// ─── API Response Types ─────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
