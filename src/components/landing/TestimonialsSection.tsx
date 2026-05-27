"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/constants";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-[#07070a]">
      {/* Decorative Blur Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-pink-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-pink-500/10 text-pink-400 border border-pink-500/20"
          >
            <span>★</span> Loved by creators
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight"
          >
            What fellow <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">editors say</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-[var(--muted-fg)] leading-relaxed max-w-xl mx-auto"
          >
            Discover how creators are scaling their pipelines and dominating visual platforms using NOXIR.
          </motion.p>
        </div>

        {/* Carousel Grid / Infinite scroll animation container */}
        <div className="w-full overflow-hidden py-4 select-none relative mask-gradient">
          <motion.div
            className="flex gap-6 w-max"
            animate={{
              x: [0, -1000],
            }}
            transition={{
              ease: "linear",
              duration: 35,
              repeat: Infinity,
            }}
          >
            {/* Double the list to create infinite seamless wrap */}
            {[...testimonials, ...testimonials].map((item, idx) => (
              <div
                key={idx}
                className="w-[380px] shrink-0 p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] hover:border-pink-500/20 hover:shadow-lg hover:shadow-pink-500/5 transition-all flex flex-col justify-between gap-6"
              >
                <p className="text-sm text-zinc-300 leading-relaxed italic">
                  &quot;{item.content}&quot;
                </p>

                <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-4">
                  <div className="flex items-center gap-3">
                    {/* Fallback avatar shape with initials */}
                    <div className="h-10 w-10 rounded-full bg-pink-600/10 border border-pink-500/20 flex items-center justify-center text-xs font-bold text-pink-400">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{item.name}</h4>
                      <span className="text-[10px] text-[var(--muted-fg)] mt-0.5 block">{item.role}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < item.rating ? "text-amber-400 fill-amber-400" : "text-zinc-600"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
