"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { pricingPlans } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" className="py-24 bg-[#0a0a0f] relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[20%] left-[25%] w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20"
          >
            <Sparkles className="h-3.5 w-3.5" /> Simple, transparent pricing
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight"
          >
            Plans that scale with your <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500">creative output</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-[var(--muted-fg)] leading-relaxed max-w-xl mx-auto"
          >
            Start free and upgrade when your pipeline expands. Choose billing cycle to save more.
          </motion.p>
        </div>

        {/* Billing cycle toggle */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2 bg-[var(--surface)] p-1.5 rounded-2xl border border-[var(--border-color)]">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                billingCycle === "monthly"
                  ? "bg-violet-600 text-white shadow"
                  : "text-[var(--muted-fg)] hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                billingCycle === "yearly"
                  ? "bg-violet-600 text-white shadow"
                  : "text-[var(--muted-fg)] hover:text-white"
              }`}
            >
              Yearly Billing
              <span className="text-[9px] font-black uppercase bg-violet-500/20 text-violet-400 px-1.5 py-0.5 rounded-full">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, idx) => {
            const price = billingCycle === "monthly" ? plan.price.monthly : plan.price.yearly;
            const period = billingCycle === "monthly" ? "mo" : "yr";

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`group relative rounded-3xl p-8 border bg-[var(--surface)] transition-all flex flex-col justify-between h-full ${
                  plan.popular
                    ? "border-violet-500 shadow-xl shadow-violet-500/5 ring-1 ring-violet-500/20"
                    : "border-[var(--border-color)] hover:border-white/10"
                }`}
              >
                {/* Popular banner glow overlay */}
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-t from-violet-600/[0.02] via-transparent to-transparent pointer-events-none rounded-3xl" />
                )}

                <div className="space-y-6">
                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                      <p className="text-xs text-[var(--muted-fg)] mt-1">{plan.description}</p>
                    </div>
                    {plan.popular && (
                      <span className="text-[10px] font-black uppercase bg-violet-600 text-white px-2.5 py-1 rounded-full shadow-md">
                        Popular
                      </span>
                    )}
                  </div>

                  {/* Price display */}
                  <div className="flex items-baseline gap-1 text-white">
                    <span className="text-4xl font-black">${price}</span>
                    <span className="text-xs text-[var(--muted-fg)]">/{period}</span>
                  </div>

                  {/* Features list */}
                  <ul className="space-y-3 pt-6 border-t border-[var(--border-color)]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Action button */}
                <div className="pt-8">
                  <Button
                    variant={plan.popular ? "gradient" : "secondary"}
                    className="w-full py-3"
                  >
                    {plan.cta}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
