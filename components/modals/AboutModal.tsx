"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, X, Check, Mail, ArrowUpRight } from "lucide-react";
import { LiquidGlassPill, LiquidGlassButton } from "../ui/liquid-glass";
import { experiences, ExperienceItem, getExperienceTheme } from "@/data";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: string | undefined;
  onToggleTheme: (e: React.MouseEvent) => void;
  copied: boolean;
  onCopyEmail: () => void;
  onOpenExperience: (exp: ExperienceItem) => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  isOpen,
  onClose,
  currentTheme,
  onToggleTheme,
  copied,
  onCopyEmail,
  onOpenExperience,
}) => {
  return (
<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ y: "100%", opacity: 0.9 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "100%", opacity: 0.9 }}
      transition={{
        type: "spring",
        stiffness: 320,
        damping: 34,
        mass: 0.9,
      }}
      className="fixed inset-0 z-[9999] bg-[#f5f5f7] dark:bg-[#0a0a0c] text-[#1d1d1f] dark:text-white overflow-y-auto"
    >
      {/* Top-Right Sticky Theme Toggle & Close Button (Exact Dousan Miao Layout) */}
      <div className="fixed top-6 right-6 sm:top-8 sm:right-10 z-50 flex items-center gap-3">
        {/* Liquid Glass Theme Switch */}
        <button
          onClick={(e) => onToggleTheme(e)}
          aria-label="Toggle color mode"
          className="relative flex items-center justify-between w-[84px] h-11 p-1.5 rounded-full bg-white/85 dark:bg-[#18181b]/90 backdrop-blur-2xl border border-black/[0.1] dark:border-white/[0.22] shadow-[0_6px_20px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.25)] cursor-pointer transition-colors"
        >
          <span className="flex w-8 h-8 items-center justify-center text-[#6e6e73] dark:text-neutral-500 z-10">
            <Sun className="w-4 h-4" />
          </span>
          <span className="flex w-8 h-8 items-center justify-center text-[#6e6e73] dark:text-neutral-500 z-10">
            <Moon className="w-4 h-4" />
          </span>
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={`absolute top-1 bottom-1 w-8 rounded-full bg-white dark:bg-white shadow-[0_2px_8px_rgba(0,0,0,0.15)] flex items-center justify-center ${currentTheme === "dark" ? "right-1.5" : "left-1.5"
              }`}
          >
            {currentTheme === "dark" ? (
              <Moon className="w-4 h-4 text-[#1d1d1f]" />
            ) : (
              <Sun className="w-4 h-4 text-[#1d1d1f]" />
            )}
          </motion.div>
        </button>

        {/* Liquid Glass Circular Close Button */}
        <button
          onClick={() => onClose()}
          aria-label="Close About Me"
          className="flex items-center justify-center w-11 h-11 rounded-full bg-white/85 dark:bg-[#18181b]/90 backdrop-blur-2xl border border-black/[0.1] dark:border-white/[0.22] shadow-[0_6px_20px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.25)] text-[#1d1d1f] dark:text-white hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Centered Single-Column Editorial Content */}
      <div className="max-w-[640px] mx-auto px-6 pt-20 pb-24">
        {/* Circular Portrait Avatar */}
        <div className="relative w-24 h-24 rounded-full overflow-hidden border border-black/10 dark:border-white/15 shadow-sm mb-8">
          <Image
            src="/portrait2.webp"
            alt="Muhammad Bintang Al-Fath"
            fill
            className="object-cover"
          />
        </div>

        {/* Editorial Headline */}
        <h1 className="text-3xl sm:text-[38px] font-bold tracking-[-0.03em] text-[#1d1d1f] dark:text-white leading-[1.15]">
          Bintang Al-Fath is an iOS Developer crafting
          thoughtful, human-centered mobile experiences.
        </h1>

        {/* Editorial Narrative Paragraphs */}
        <div className="mt-7 space-y-5 text-[14.5px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6]">
          <p>
            Based in Bali, Bintang is an iOS Developer
            currently at{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              Apple Developer Academy @ BINUS — Bali
            </span>{" "}
            and a Software Engineering student at Telkom University. He
            excels at navigating product ambiguity, collaborating across
            design and engineering, and transforming everyday problems
            into intuitive, tactile native iOS apps.
          </p>
          <p>
            Currently, Bintang builds and ships native iOS products end to
            end—including{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              Your Space
            </span>{" "}
            (a 100% on-device AI constellation journal powered by Apple
            Intelligence &amp; Metal shaders),{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              fraqments
            </span>{" "}
            (a 3D spatial moments journal featuring Dynamic Island &amp;
            Live Activities),{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              Kinario
            </span>
            ,{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              Omawe
            </span>{" "}
            (a shared group trip planner &amp; real-time location tracker
            live on the App Store),{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              Nomi
            </span>
            ,{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              BlooBook
            </span>
            , and{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              Newblie
            </span>
            .
          </p>
          <p>
            His background includes a tenure as an{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              R&amp;D Intern at Telkomsel
            </span>{" "}
            prototyping digital product initiatives, serving as a{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              Mentor &amp; Curriculum Developer at GDGoC
            </span>
            , and mentoring study groups in Flutter mobile development at{" "}
            <span className="font-medium text-[#1d1d1f] dark:text-white">
              Mobile Innovation Lab
            </span>
            . Outside of shipping code, he enjoys sharing knowledge with
            developer communities and is always open to a thoughtful
            conversation.
          </p>
        </div>

        {/* Skill / Craft Pills */}
        <div className="flex flex-wrap gap-2.5 mt-7">
          {[
            " Native iOS & SwiftUI",
            "🚀 Delivering 0-to-1 apps",
            "✨ Spatial & WidgetKit craft",
            "🤝 Cross-functional collaboration",
            "📱 Flutter & Mobile R&D",
          ].map((skill) => (
            <LiquidGlassPill
              key={skill}
              className="px-3.5 py-1.5 text-xs font-medium"
            >
              <span>{skill}</span>
            </LiquidGlassPill>
          ))}
        </div>

        {/* Copy Email Action Button */}
        <div className="mt-7">
          <LiquidGlassButton
            onClick={onCopyEmail}
            className="px-6 py-3"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span>Copied email</span>
              </>
            ) : (
              <>
                <Mail className="w-4 h-4" />
                <span>Copy email</span>
              </>
            )}
          </LiquidGlassButton>
        </div>

        {/* Experience Vertical Timeline (Dousan Miao Screenshot 2 Style) */}
        <div className="mt-14 space-y-6">
          {experiences.map((exp, idx, arr) => {
            const expTheme = getExperienceTheme(exp.id);
            return (
              <div
                key={exp.id}
                onClick={() => {
                  onClose();
                  onOpenExperience(exp);
                }}
                className="group relative pl-8 cursor-pointer -mx-3 p-3 rounded-2xl hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-all"
              >
                {/* Timeline Dot */}
                <span className={`absolute left-3 top-4.5 w-2.5 h-2.5 rounded-full ${exp.dotClass} transition-transform group-hover:scale-125`} />
                {/* Timeline Connecting Line */}
                {idx !== arr.length - 1 && (
                  <span className="absolute left-[16.5px] top-7 -bottom-6 w-[1px] bg-black/[0.08] dark:bg-white/[0.1]" />
                )}

                <div className="flex items-baseline justify-between gap-4">
                  <h3 className={`text-[15px] font-semibold text-[#1d1d1f] dark:text-white ${expTheme.hoverText} transition-colors flex items-center gap-1.5`}>
                    <span>{exp.company}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </h3>
                  <span className="text-xs text-[#6e6e73] dark:text-[#86868b] shrink-0 tabular-nums">
                    {exp.period}
                  </span>
                </div>
                <p className="text-[13px] font-medium text-[#1d1d1f]/80 dark:text-white/80 mt-0.5">
                  {exp.role} &bull; <span className="text-xs text-[#6e6e73] dark:text-[#86868b]">{exp.location}</span>
                </p>
                <p className="text-[13.5px] leading-relaxed text-[#515154] dark:text-[#a1a1a6] mt-2">
                  {exp.tagline}
                </p>
                <div className={`mt-2 text-xs font-semibold ${expTheme.text} opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1`}>
                  <span>View Experience Case Study</span>
                  <span>&rarr;</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Centered Monogram Logo */}
        <div className="mt-16 flex justify-center">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-black/10 dark:border-white/15 shadow-xs bg-white dark:bg-[#1a1a1c]">
            <Image
              src="/logo.webp"
              alt="Bintang Logo"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </motion.div>
  )}
</AnimatePresence>
  );
};
