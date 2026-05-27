"use client";

import { useState, useMemo } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Loader2,
  Github,
  AlertCircle,
  Check,
  X,
} from "lucide-react";
import { confirmPasswordSchema, type ConfirmPasswordInput } from "@/lib/validations";

function PasswordStrengthIndicator({ password }: { password: string }) {
  const checks = useMemo(() => {
    return {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[^A-Za-z0-9]/.test(password),
    };
  }, [password]);

  const strength = useMemo(() => {
    const passed = Object.values(checks).filter(Boolean).length;
    if (passed === 0) return { level: 0, label: "", color: "" };
    if (passed <= 2) return { level: 1, label: "Weak", color: "bg-red-500" };
    if (passed <= 3) return { level: 2, label: "Fair", color: "bg-amber-500" };
    if (passed <= 4) return { level: 3, label: "Good", color: "bg-nox-blue" };
    return { level: 4, label: "Strong", color: "bg-nox-green" };
  }, [checks]);

  if (!password) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="mt-3 space-y-3"
    >
      {/* Strength bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Password strength</span>
          <span
            className={`text-xs font-medium ${
              strength.level <= 1
                ? "text-red-400"
                : strength.level === 2
                ? "text-amber-400"
                : strength.level === 3
                ? "text-nox-blue"
                : "text-nox-green"
            }`}
          >
            {strength.label}
          </span>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((level) => (
            <motion.div
              key={level}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                level <= strength.level ? strength.color : "bg-border"
              }`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: level * 0.05 }}
            />
          ))}
        </div>
      </div>

      {/* Requirements checklist */}
      <div className="grid grid-cols-2 gap-1.5">
        {[
          { key: "length", label: "8+ characters", met: checks.length },
          { key: "uppercase", label: "Uppercase", met: checks.uppercase },
          { key: "lowercase", label: "Lowercase", met: checks.lowercase },
          { key: "number", label: "Number", met: checks.number },
        ].map(({ key, label, met }) => (
          <motion.div
            key={key}
            className="flex items-center gap-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {met ? (
              <Check className="w-3 h-3 text-nox-green" />
            ) : (
              <X className="w-3 h-3 text-muted-foreground/50" />
            )}
            <span
              className={`text-xs ${
                met ? "text-nox-green" : "text-muted-foreground/50"
              }`}
            >
              {label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<ConfirmPasswordInput>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ConfirmPasswordInput, string>>
  >({});
  const [globalError, setGlobalError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ConfirmPasswordInput]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (globalError) setGlobalError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setGlobalError("");
    setErrors({});

    const validation = confirmPasswordSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: Partial<Record<keyof ConfirmPasswordInput, string>> = {};
      for (const issue of validation.error.issues) {
        const field = issue.path[0] as keyof ConfirmPasswordInput;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setGlobalError(data.error || "Registration failed. Please try again.");
        return;
      }

      // Auto sign-in after successful registration
      const signInResult = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (signInResult?.error) {
        // Registration succeeded but auto-sign-in failed — redirect to login
        router.push("/login");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setGlobalError("Something went wrong. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSocialSignIn(provider: "github" | "google") {
    try {
      await signIn(provider, { callbackUrl: "/dashboard" });
    } catch {
      setGlobalError(`Failed to sign up with ${provider}. Please try again.`);
    }
  }

  const formAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.07,
      },
    },
  };

  const itemAnimation = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.div
      variants={formAnimation}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      {/* Header */}
      <motion.div variants={itemAnimation} className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Create your account
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Start your creative journey with NOXIR Studio
        </p>
      </motion.div>

      {/* Global error */}
      {globalError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center gap-3 rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          {globalError}
        </motion.div>
      )}

      {/* Social signup buttons */}
      <motion.div variants={itemAnimation} className="grid grid-cols-2 gap-3 mb-6">
        <button
          type="button"
          onClick={() => handleSocialSignIn("github")}
          disabled={isLoading}
          className="flex items-center justify-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground transition-all hover:bg-surface-hover hover:border-nox-purple/30 hover:shadow-lg hover:shadow-nox-purple/5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Github className="w-4 h-4" />
          GitHub
        </button>
        <button
          type="button"
          onClick={() => handleSocialSignIn("google")}
          disabled={isLoading}
          className="flex items-center justify-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground transition-all hover:bg-surface-hover hover:border-nox-purple/30 hover:shadow-lg hover:shadow-nox-purple/5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Google
        </button>
      </motion.div>

      {/* Divider */}
      <motion.div variants={itemAnimation} className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-3 text-muted-foreground">
            or sign up with email
          </span>
        </div>
      </motion.div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <motion.div variants={itemAnimation}>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full rounded-xl border ${
                errors.name ? "border-red-500/50" : "border-border"
              } bg-surface pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-nox-purple/50 focus:border-nox-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
            />
          </div>
          {errors.name && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 text-xs text-red-400"
            >
              {errors.name}
            </motion.p>
          )}
        </motion.div>

        {/* Email */}
        <motion.div variants={itemAnimation}>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
            Email
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full rounded-xl border ${
                errors.email ? "border-red-500/50" : "border-border"
              } bg-surface pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-nox-purple/50 focus:border-nox-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
            />
          </div>
          {errors.email && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 text-xs text-red-400"
            >
              {errors.email}
            </motion.p>
          )}
        </motion.div>

        {/* Password */}
        <motion.div variants={itemAnimation}>
          <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1.5">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full rounded-xl border ${
                errors.password ? "border-red-500/50" : "border-border"
              } bg-surface pl-10 pr-12 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-nox-purple/50 focus:border-nox-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 text-xs text-red-400"
            >
              {errors.password}
            </motion.p>
          )}
          <PasswordStrengthIndicator password={formData.password} />
        </motion.div>

        {/* Confirm Password */}
        <motion.div variants={itemAnimation}>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full rounded-xl border ${
                errors.confirmPassword ? "border-red-500/50" : "border-border"
              } bg-surface pl-10 pr-12 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-nox-purple/50 focus:border-nox-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 text-xs text-red-400"
            >
              {errors.confirmPassword}
            </motion.p>
          )}
        </motion.div>

        {/* Terms */}
        <motion.p variants={itemAnimation} className="text-xs text-muted-foreground">
          By creating an account, you agree to our{" "}
          <Link
            href="#"
            className="text-nox-purple hover:text-nox-purple-light transition-colors underline underline-offset-2"
          >
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            href="#"
            className="text-nox-purple hover:text-nox-purple-light transition-colors underline underline-offset-2"
          >
            Privacy Policy
          </Link>
          .
        </motion.p>

        {/* Submit button */}
        <motion.div variants={itemAnimation}>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-nox-purple to-nox-blue px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-nox-purple/25 transition-all hover:shadow-xl hover:shadow-nox-purple/30 hover:brightness-110 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Creating account...
              </>
            ) : (
              "Create Account"
            )}
          </button>
        </motion.div>
      </form>

      {/* Footer */}
      <motion.p
        variants={itemAnimation}
        className="mt-8 text-center text-sm text-muted-foreground"
      >
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-nox-purple hover:text-nox-purple-light transition-colors"
        >
          Sign in
        </Link>
      </motion.p>
    </motion.div>
  );
}
