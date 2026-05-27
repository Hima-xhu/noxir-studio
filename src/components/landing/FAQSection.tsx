"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { faqItems } from "@/lib/constants";
import Card from "@/components/ui/Card";

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="w-full"
    >
      <Card
        onClick={() => setIsOpen(!isOpen)}
        className="p-5 bg-[var(--surface)] border border-[var(--border-color)] hover:border-violet-500/20 transition-all cursor-pointer select-none"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <HelpCircle className="h-4.5 w-4.5 text-violet-400 shrink-0" />
            <h4 className="font-semibold text-white text-sm sm:text-base">{question}</h4>
          </div>
          {isOpen ? (
            <ChevronUp className="h-4.5 w-4.5 text-violet-400 shrink-0" />
          ) : (
            <ChevronDown className="h-4.5 w-4.5 text-[var(--muted-fg)] shrink-0" />
          )}
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: "auto", opacity: 1, marginTop: 12 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden border-t border-white/5 pt-3"
            >
              <p className="text-xs sm:text-sm text-[var(--muted-fg)] leading-relaxed">
                {answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-[#07070a] relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Heading */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20"
          >
            📋 Frequently Asked Questions
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight"
          >
            Got <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500">questions?</span> We got answers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-[var(--muted-fg)] max-w-lg mx-auto"
          >
            Everything you need to know about NOXIR, our AI models, portfolios, and team workspaces.
          </motion.p>
        </div>

        {/* FAQs List */}
        <div className="flex flex-col gap-4">
          {faqItems.map((item, idx) => (
            <FAQItem key={idx} {...item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
