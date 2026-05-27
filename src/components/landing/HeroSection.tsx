"use client";

import { useEffect, useRef, useCallback, useMemo } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

/* ──────────────────── Particles Background ──────────────────── */

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  const particles = useMemo(() => {
    return Array.from({ length: 60 }, () => ({
      x: Math.random() * 1920,
      y: Math.random() * 1080,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      pulse: Math.random() * Math.PI * 2,
    }));
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.01;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      const currentOpacity = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139, 92, 246, ${currentOpacity})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139, 92, 246, ${currentOpacity * 0.15})`;
      ctx.fill();
    });

    // Draw connections
    particles.forEach((a, i) => {
      particles.slice(i + 1).forEach((b) => {
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${0.06 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });

    animationRef.current = requestAnimationFrame(animate);
  }, [particles]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [animate]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

/* ──────────────────── Floating Cards ──────────────────── */

function FloatingCard({
  className,
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: delay + 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 5 + delay * 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ──────────────────── Stats Counter ──────────────────── */

function AnimatedCounter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const motionValue = useMotionValue(0);
  const springVal = useSpring(motionValue, { stiffness: 50, damping: 20 });
  const display = useTransform(springVal, (v) => `${Math.floor(v)}${suffix}`);

  useEffect(() => {
    const timeout = setTimeout(() => {
      motionValue.set(value);
    }, 1200);
    return () => clearTimeout(timeout);
  }, [value, motionValue]);

  return (
    <div className="text-center">
      <motion.span className="text-2xl sm:text-3xl font-bold gradient-text block">
        {display}
      </motion.span>
      <span className="text-xs sm:text-sm text-white/50 mt-1 block">{label}</span>
    </div>
  );
}

/* ──────────────────── Hero Section ──────────────────── */

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0f]">
      {/* Gradient Mesh Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-mesh" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[128px] animate-pulse-soft" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[128px] animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-[128px] animate-pulse-soft" style={{ animationDelay: "3s" }} />
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Particles */}
      <ParticleField />

      {/* Noise texture */}
      <div className="absolute inset-0 noise pointer-events-none opacity-50" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500" />
            </span>
            <span className="text-sm font-medium text-violet-300">
              Now in Public Beta — Join 10K+ creators
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-6 max-w-5xl"
        >
          <span className="text-white">Create. Edit.</span>
          <br />
          <span className="gradient-text text-glow">Dominate.</span>
        </motion.h1>

        {/* Subline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-lg sm:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed"
        >
          The AI-powered platform for next-gen creators. Edit smarter, manage
          projects effortlessly, and showcase your work to the world.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(124, 58, 237, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600 shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 transition-all overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Get Started Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-4 rounded-xl text-base font-semibold text-white/80 hover:text-white border border-white/15 hover:border-white/30 backdrop-blur-sm hover:bg-white/5 transition-all flex items-center gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-violet-400">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
              <polygon points="10,8 16,12 10,16" fill="currentColor" />
            </svg>
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Floating Cards */}
        <div className="relative w-full max-w-5xl h-64 sm:h-80 hidden lg:block">
          {/* Left Card - Analytics Preview */}
          <FloatingCard
            className="absolute left-0 top-4 z-20"
            delay={0.2}
          >
            <div className="w-64 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 shadow-2xl shadow-black/50">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-medium text-white/60">Views Analytics</span>
              </div>
              <div className="text-3xl font-bold text-white mb-1">2.4M</div>
              <div className="flex items-center gap-1 text-xs text-emerald-400">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17l5-5 5 5M7 7l5 5 5-5" />
                </svg>
                +24.5% this month
              </div>
              <div className="flex gap-1 mt-4 items-end h-12">
                {[40, 65, 45, 80, 55, 90, 75, 95, 60, 85, 70, 100].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 1.5 + i * 0.05, duration: 0.5, ease: "easeOut" }}
                    className="flex-1 rounded-sm bg-gradient-to-t from-violet-600 to-violet-400"
                  />
                ))}
              </div>
            </div>
          </FloatingCard>

          {/* Center Card - Project Preview */}
          <FloatingCard
            className="absolute left-1/2 -translate-x-1/2 top-0 z-30"
            delay={0}
          >
            <div className="w-80 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 shadow-2xl shadow-black/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                    <span className="text-sm">✦</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">AI Project</div>
                    <div className="text-xs text-white/40">In Progress</div>
                  </div>
                </div>
                <div className="px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium">Active</div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-white/50">Render Progress</span>
                  <span className="text-violet-400 font-medium">78%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "78%" }}
                    transition={{ delay: 1.8, duration: 1.5, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-violet-600 to-purple-500"
                  />
                </div>
                <div className="flex gap-2 mt-3">
                  {["Editing", "Color", "Audio"].map((tag) => (
                    <span key={tag} className="px-2 py-1 rounded-md bg-white/5 text-white/40 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FloatingCard>

          {/* Right Card - AI Assistant */}
          <FloatingCard
            className="absolute right-0 top-8 z-20"
            delay={0.4}
          >
            <div className="w-64 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 shadow-2xl shadow-black/50">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                  <span className="text-xs">✧</span>
                </div>
                <span className="text-xs font-medium text-white/60">AI Assistant</span>
              </div>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-violet-500/30 flex items-center justify-center shrink-0">
                    <span className="text-[10px]">AI</span>
                  </div>
                  <div className="rounded-lg bg-white/5 px-3 py-2 text-xs text-white/70 leading-relaxed">
                    Try adding a speed ramp at the 0:42 mark for more impact
                  </div>
                </div>
                <div className="flex gap-2 justify-end">
                  <div className="rounded-lg bg-violet-600/20 px-3 py-2 text-xs text-violet-300 leading-relaxed">
                    Apply suggestion ✓
                  </div>
                </div>
              </div>
            </div>
          </FloatingCard>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="w-full max-w-2xl mx-auto mt-8 lg:mt-4"
        >
          <div className="flex items-center justify-center gap-8 sm:gap-16 px-8 py-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <AnimatedCounter value={10} suffix="K+" label="Creators" />
            <div className="w-px h-10 bg-white/10" />
            <AnimatedCounter value={50} suffix="M+" label="Views" />
            <div className="w-px h-10 bg-white/10" />
            <AnimatedCounter value={99} suffix=".9%" label="Uptime" />
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0f] to-transparent" />
    </section>
  );
}
