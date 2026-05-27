"use client";

import { motion } from "framer-motion";
import Link from "next/link";

function FloatingShape({
  className,
  delay = 0,
  duration = 6,
}: {
  className: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -20, 10, -15, 0],
        x: [0, 10, -5, 15, 0],
        rotate: [0, 5, -5, 3, 0],
        scale: [1, 1.05, 0.95, 1.02, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function AnimatedGridLine({
  orientation,
  position,
  delay,
}: {
  orientation: "horizontal" | "vertical";
  position: string;
  delay: number;
}) {
  const isHorizontal = orientation === "horizontal";
  return (
    <motion.div
      className={`absolute ${isHorizontal ? "h-px w-full" : "w-px h-full"} bg-gradient-to-r from-transparent via-white/10 to-transparent`}
      style={isHorizontal ? { top: position } : { left: position }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.3, 0] }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Left Side — Animated Gradient Mesh with Logo */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden bg-[#0a0a0f]">
        {/* Base gradient mesh */}
        <div className="absolute inset-0 bg-gradient-mesh" />

        {/* Animated aurora gradient */}
        <motion.div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "linear-gradient(135deg, rgba(124,58,237,0.3) 0%, rgba(59,130,246,0.2) 25%, rgba(236,72,153,0.15) 50%, rgba(16,185,129,0.1) 75%, rgba(124,58,237,0.3) 100%)",
            backgroundSize: "400% 400%",
          }}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid opacity-30" />

        {/* Animated grid lines */}
        <AnimatedGridLine orientation="horizontal" position="25%" delay={0} />
        <AnimatedGridLine orientation="horizontal" position="50%" delay={2} />
        <AnimatedGridLine orientation="horizontal" position="75%" delay={4} />
        <AnimatedGridLine orientation="vertical" position="33%" delay={1} />
        <AnimatedGridLine orientation="vertical" position="66%" delay={3} />

        {/* Floating shapes */}
        <FloatingShape
          className="absolute top-[15%] left-[20%] w-20 h-20 rounded-full bg-gradient-to-br from-nox-purple/30 to-nox-blue/20 blur-xl"
          delay={0}
          duration={7}
        />
        <FloatingShape
          className="absolute top-[60%] left-[15%] w-32 h-32 rounded-full bg-gradient-to-br from-nox-pink/20 to-nox-purple/15 blur-2xl"
          delay={1}
          duration={8}
        />
        <FloatingShape
          className="absolute top-[30%] right-[20%] w-24 h-24 rounded-full bg-gradient-to-br from-nox-blue/25 to-nox-cyan/15 blur-xl"
          delay={2}
          duration={6}
        />
        <FloatingShape
          className="absolute bottom-[20%] right-[30%] w-16 h-16 rounded-full bg-gradient-to-br from-nox-green/20 to-nox-blue/15 blur-lg"
          delay={0.5}
          duration={9}
        />
        <FloatingShape
          className="absolute top-[45%] left-[55%] w-12 h-12 rounded-2xl rotate-45 border border-white/10 bg-white/5 backdrop-blur-sm"
          delay={1.5}
          duration={5}
        />
        <FloatingShape
          className="absolute top-[75%] left-[40%] w-10 h-10 rounded-xl rotate-12 border border-nox-purple/20 bg-nox-purple/5 backdrop-blur-sm"
          delay={3}
          duration={7}
        />
        <FloatingShape
          className="absolute top-[20%] left-[65%] w-8 h-8 rounded-lg rotate-[-20deg] border border-nox-blue/20 bg-nox-blue/5 backdrop-blur-sm"
          delay={2.5}
          duration={6}
        />

        {/* Radial glow behind logo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-nox-purple/10 rounded-full blur-3xl" />

        {/* Logo and content */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            {/* Logo mark */}
            <motion.div
              className="relative mb-8"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-nox-purple to-nox-blue flex items-center justify-center shadow-2xl shadow-nox-purple/30">
                <span className="text-3xl font-black text-white tracking-tighter">N</span>
              </div>
              {/* Orbiting dot */}
              <motion.div
                className="absolute w-3 h-3 rounded-full bg-nox-pink shadow-lg shadow-nox-pink/50"
                style={{ top: -6, left: "50%", marginLeft: -6 }}
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>

            {/* Logo text */}
            <Link href="/" className="group">
              <h1 className="text-5xl font-black tracking-tight mb-3">
                <span className="gradient-text">NOXIR</span>
              </h1>
              <p className="text-lg font-medium text-white/60 tracking-widest uppercase">
                Studio
              </p>
            </Link>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-8 text-white/40 text-base max-w-xs leading-relaxed"
            >
              The AI-powered platform built for creators who push boundaries.
            </motion.p>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-10 flex flex-wrap gap-3 justify-center max-w-sm"
            >
              {["AI Assistant", "Projects", "Portfolio", "Analytics", "Teams"].map(
                (feature, i) => (
                  <motion.span
                    key={feature}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 text-white/50 border border-white/10 backdrop-blur-sm"
                  >
                    {feature}
                  </motion.span>
                )
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Noise overlay */}
        <div className="absolute inset-0 noise pointer-events-none" />

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0f] to-transparent" />
      </div>

      {/* Right Side — Auth Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12 bg-background relative overflow-hidden">
        {/* Subtle background effects for the form side */}
        <div className="absolute inset-0 bg-gradient-mesh opacity-30 dark:opacity-20" />
        <div className="absolute inset-0 bg-grid opacity-20" />

        {/* Content container */}
        <div className="relative z-10 w-full max-w-md">
          {/* Mobile logo (shown on small screens) */}
          <div className="lg:hidden flex items-center justify-center mb-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nox-purple to-nox-blue flex items-center justify-center shadow-lg shadow-nox-purple/20">
                <span className="text-lg font-black text-white tracking-tighter">N</span>
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight">
                  <span className="gradient-text">NOXIR</span>
                </h1>
                <p className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase -mt-0.5">
                  Studio
                </p>
              </div>
            </Link>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
