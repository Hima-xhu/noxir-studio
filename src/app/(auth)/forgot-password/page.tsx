"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    setError("");

    // Simulate sending recovery email
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
    }, 1500);
  };

  const containerAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.08
      }
    }
  };

  const itemAnimation = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div
      variants={containerAnimation}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      <motion.div variants={itemAnimation} className="mb-6">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--muted-fg)] hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Sign In
        </Link>
      </motion.div>

      {success ? (
        <motion.div variants={itemAnimation} className="space-y-6 text-center">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-white">Check your email</h2>
            <p className="text-xs text-[var(--muted-fg)] max-w-sm mx-auto leading-relaxed">
              We have sent password recovery instructions to <span className="text-white font-semibold">{email}</span>.
            </p>
          </div>
          <div className="pt-2">
            <Link href="/login" className="w-full">
              <Button variant="secondary" className="w-full">
                Return to Login
              </Button>
            </Link>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-6">
          <motion.div variants={itemAnimation}>
            <h2 className="text-3xl font-bold tracking-tight text-white">Reset password</h2>
            <p className="mt-2 text-xs text-[var(--muted-fg)] leading-relaxed">
              Enter your registered email address below, and we will send you instructions to recover your password.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <motion.div variants={itemAnimation}>
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </motion.div>

            <motion.div variants={itemAnimation}>
              <Button
                variant="gradient"
                className="w-full py-3"
                type="submit"
                loading={isLoading}
                disabled={!email.trim()}
              >
                Send Instructions
              </Button>
            </motion.div>
          </form>
        </div>
      )}
    </motion.div>
  );
}
