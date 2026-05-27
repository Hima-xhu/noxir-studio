"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import Button from "@/components/ui/Button";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setEmail("");
    }, 1200);
  };

  return (
    <section className="py-24 bg-[#0a0a0f] relative overflow-hidden">
      {/* Background glowing meshes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="bg-gradient-to-br from-violet-950/20 via-surface/40 to-purple-950/10 p-12 md:p-16 rounded-3xl border border-violet-500/20 shadow-2xl relative overflow-hidden text-center space-y-8">
          
          {/* Sparkle decorative */}
          <div className="absolute top-6 left-6 opacity-20">
            <Sparkles className="h-8 w-8 text-violet-400" />
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight"
            >
              Ready to create <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-rose-400">
                something amazing?
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sm md:text-base text-[var(--muted-fg)] leading-relaxed"
            >
              Join 10K+ editors, creators, and studios scaling their post-production using NOXIR Studio.
            </motion.p>
          </div>

          {/* Email Signup Form */}
          <div className="max-w-md mx-auto">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex items-center justify-center gap-2 text-emerald-400 text-sm font-semibold"
              >
                <Check className="h-5 w-5" />
                Awesome! You have been added to our early access queue.
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors placeholder:text-[var(--muted-fg)]"
                  required
                />
                <Button
                  variant="gradient"
                  type="submit"
                  loading={loading}
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  Join Waitlist
                </Button>
              </form>
            )}
          </div>

          {/* Social Proof Stats */}
          <div className="pt-8 border-t border-[var(--border-color)] max-w-lg mx-auto grid grid-cols-3 gap-6 text-center">
            <div>
              <span className="text-xl md:text-2xl font-black text-white block">10K+</span>
              <span className="text-[10px] text-[var(--muted-fg)] uppercase tracking-wider block mt-1">Creators</span>
            </div>
            <div>
              <span className="text-xl md:text-2xl font-black text-white block">50M+</span>
              <span className="text-[10px] text-[var(--muted-fg)] uppercase tracking-wider block mt-1">Views Generated</span>
            </div>
            <div>
              <span className="text-xl md:text-2xl font-black text-white block">99.9%</span>
              <span className="text-[10px] text-[var(--muted-fg)] uppercase tracking-wider block mt-1">Render Uptime</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
