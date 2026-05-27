import { z } from "zod";

// ─── Auth Schemas ──────────────────────────────────────────

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const confirmPasswordSchema = registerSchema.extend({
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type ConfirmPasswordInput = z.infer<typeof confirmPasswordSchema>;

// ─── Project Schemas ───────────────────────────────────────

export const projectSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .min(2, "Title must be at least 2 characters")
    .max(100, "Title must be less than 100 characters"),
  description: z
    .string()
    .max(500, "Description must be less than 500 characters")
    .optional()
    .nullable(),
  type: z.enum(["VIDEO", "ANIME", "MOTION", "DESIGN"], {
    required_error: "Project type is required",
  }),
  tags: z
    .string()
    .max(500, "Tags string too long")
    .optional()
    .nullable(),
  isPublic: z.boolean().optional().default(false),
  status: z
    .enum(["DRAFT", "ACTIVE", "COMPLETED", "ARCHIVED"])
    .optional()
    .default("DRAFT"),
});

export type ProjectInput = z.infer<typeof projectSchema>;

// ─── Portfolio Schemas ─────────────────────────────────────

export const portfolioSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .min(2, "Title must be at least 2 characters")
    .max(100, "Title must be less than 100 characters"),
  description: z
    .string()
    .max(1000, "Description must be less than 1000 characters")
    .optional()
    .nullable(),
  theme: z.enum(["dark", "light", "neon", "minimal"]).optional().default("dark"),
  isPublic: z.boolean().optional().default(true),
  customSlug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .max(50, "Slug must be less than 50 characters")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens")
    .optional()
    .nullable(),
  headerImage: z.string().url("Header image must be a valid URL").optional().nullable(),
  accentColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Accent color must be a valid hex color")
    .optional()
    .default("#7c3aed"),
});

export type PortfolioInput = z.infer<typeof portfolioSchema>;

export const portfolioItemSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(100, "Title must be less than 100 characters"),
  description: z
    .string()
    .max(500, "Description must be less than 500 characters")
    .optional()
    .nullable(),
  mediaUrl: z.string().url("Media URL must be a valid URL"),
  mediaType: z.enum(["IMAGE", "VIDEO"]),
  tags: z.string().optional().nullable(),
  order: z.number().int().min(0).optional().default(0),
});

export type PortfolioItemInput = z.infer<typeof portfolioItemSchema>;

// ─── Team Schemas ──────────────────────────────────────────

export const teamSchema = z.object({
  name: z
    .string()
    .min(1, "Team name is required")
    .min(2, "Team name must be at least 2 characters")
    .max(50, "Team name must be less than 50 characters"),
  description: z
    .string()
    .max(300, "Description must be less than 300 characters")
    .optional()
    .nullable(),
  avatar: z.string().url("Avatar must be a valid URL").optional().nullable(),
});

export type TeamInput = z.infer<typeof teamSchema>;

export const teamInviteSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  role: z.enum(["ADMIN", "MEMBER"]).optional().default("MEMBER"),
});

export type TeamInviteInput = z.infer<typeof teamInviteSchema>;

// ─── Task Schemas ──────────────────────────────────────────

export const taskSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .min(2, "Title must be at least 2 characters")
    .max(200, "Title must be less than 200 characters"),
  description: z
    .string()
    .max(1000, "Description must be less than 1000 characters")
    .optional()
    .nullable(),
  status: z
    .enum(["TODO", "IN_PROGRESS", "REVIEW", "DONE"])
    .optional()
    .default("TODO"),
  priority: z
    .enum(["LOW", "MEDIUM", "HIGH", "URGENT"])
    .optional()
    .default("MEDIUM"),
  dueDate: z.coerce.date().optional().nullable(),
  assigneeId: z.string().optional().nullable(),
  projectId: z.string().optional().nullable(),
  teamId: z.string().optional().nullable(),
});

export type TaskInput = z.infer<typeof taskSchema>;

// ─── Schedule Schemas ──────────────────────────────────────

export const scheduleSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .min(2, "Title must be at least 2 characters")
    .max(200, "Title must be less than 200 characters"),
  description: z
    .string()
    .max(500, "Description must be less than 500 characters")
    .optional()
    .nullable(),
  platform: z.enum(["YOUTUBE", "TIKTOK", "INSTAGRAM", "TWITTER", "OTHER"], {
    required_error: "Platform is required",
  }),
  scheduledAt: z.coerce.date({
    required_error: "Scheduled date is required",
  }),
  status: z
    .enum(["SCHEDULED", "PUBLISHED", "CANCELLED"])
    .optional()
    .default("SCHEDULED"),
});

export type ScheduleInput = z.infer<typeof scheduleSchema>;

// ─── Comment Schema ────────────────────────────────────────

export const commentSchema = z.object({
  content: z
    .string()
    .min(1, "Comment is required")
    .max(2000, "Comment must be less than 2000 characters"),
  projectId: z.string().min(1, "Project ID is required"),
  parentId: z.string().optional().nullable(),
});

export type CommentInput = z.infer<typeof commentSchema>;

// ─── AI Chat Schema ────────────────────────────────────────

export const aiChatSchema = z.object({
  message: z
    .string()
    .min(1, "Message is required")
    .max(5000, "Message must be less than 5000 characters"),
  category: z.string().optional(),
});

export type AIChatInput = z.infer<typeof aiChatSchema>;

// ─── Settings Schema ───────────────────────────────────────

export const userSettingsSchema = z.object({
  name: z.string().min(2).max(50).optional(),
  bio: z.string().max(300).optional().nullable(),
  image: z.string().url().optional().nullable(),
  theme: z.enum(["dark", "light"]).optional(),
  soundEnabled: z.boolean().optional(),
  socials: z.string().optional().nullable(),
});

export type UserSettingsInput = z.infer<typeof userSettingsSchema>;

// ─── Forgot Password Schema ───────────────────────────────

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
