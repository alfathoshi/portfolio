"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Sun,
  Moon,
  X,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Globe,
} from "lucide-react";
import { LiquidGlassPill, LiquidGlassButton } from "../ui/liquid-glass";
import {
  ProjectItem,
  shortTaglines,
  getProjectStatus,
} from "@/data/projectScreenshots";
import { YourSpaceCaseStudy } from "../case-studies/YourSpaceCaseStudy";
import { FraqmentsCaseStudy } from "../case-studies/FraqmentsCaseStudy";
import { KinarioCaseStudy } from "../case-studies/KinarioCaseStudy";
import { OmaweCaseStudy } from "../case-studies/OmaweCaseStudy";
import { NomiCaseStudy } from "../case-studies/NomiCaseStudy";
import { BlooBookCaseStudy } from "../case-studies/BlooBookCaseStudy";
import { NewblieCaseStudy } from "../case-studies/NewblieCaseStudy";

interface ProjectModalProps {
  selectedProject: ProjectItem | null;
  sheetRef: React.RefObject<HTMLDivElement | null>;
  currentTheme: string | undefined;
  onClose: () => void;
  onNavigate: (dir: -1 | 1) => void;
  onToggleTheme: (e: React.MouseEvent) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  selectedProject,
  sheetRef,
  currentTheme,
  onClose,
  onNavigate,
  onToggleTheme,
}) => {
  const renderCaseStudy = (project: ProjectItem) => {
    switch (project.title.toLowerCase()) {
      case "your space":
        return <YourSpaceCaseStudy project={project} />;
      case "fraqments":
        return <FraqmentsCaseStudy project={project} currentTheme={currentTheme} />;
      case "kinario":
        return <KinarioCaseStudy project={project} />;
      case "omawe":
        return <OmaweCaseStudy project={project} />;
      case "nomi":
        return <NomiCaseStudy project={project} currentTheme={currentTheme} />;
      case "bloobook":
        return <BlooBookCaseStudy project={project} />;
      case "newblie":
        return <NewblieCaseStudy project={project} currentTheme={currentTheme} />;
      default:
        return (
  /* ==================== CLEAN EDITORIAL BOTTOM SHEET FOR OTHER APPS ==================== */
  <div className="max-w-[760px] mx-auto px-6 pt-20 pb-28">
    <div>
      {/* HStack: Title on left, Status Pill on right */}
      <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
        <h1 className="text-4xl sm:text-[48px] font-bold tracking-[-0.035em] text-[#1d1d1f] dark:text-white leading-[1.08]">
          {project.title}
        </h1>

        <LiquidGlassPill className="px-3.5 py-1.5 text-xs font-medium shrink-0">
          <span
            className={`h-2 w-2 rounded-full ${getProjectStatus(project).dotClass
              }`}
          />
          <span>{getProjectStatus(project).label}</span>
        </LiquidGlassPill>
      </div>

      {/* Subtitle underneath full-width */}
      <p className="text-[14.5px] sm:text-[16px] text-[#6e6e73] dark:text-[#86868b] mt-3 sm:mt-3.5 leading-relaxed">
        {shortTaglines[project.title] ||
          project.tag}
      </p>
    </div>

    {/* Screenshot Gallery Showcase */}
    <div className="mt-10 rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] p-6 sm:p-8">
      <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none]">
        {(project.screenshots || [project.img]).map(
          (src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`${project.title} screenshot ${idx + 1}`}
              className="h-[380px] sm:h-[440px] w-auto object-contain rounded-[22px] snap-center shrink-0 shadow-md"
            />
          )
        )}
      </div>
    </div>

    <div className="mt-10 space-y-6">
      <p className="text-[15px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        {project.des}
      </p>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        {project.link && !project.link.includes("github.com") && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LiquidGlassButton>
              <span>
                {getProjectStatus(project).ctaLabel}
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </LiquidGlassButton>
          </a>
        )}
        {"website" in project &&
          (project as { website?: string }).website && (
            <a
              href={
                (project as { website?: string }).website!
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              <LiquidGlassButton>
                <Globe className="w-4 h-4" />
                <span>Visit Website</span>
              </LiquidGlassButton>
            </a>
          )}
      </div>
    </div>

    {/* Bottom Centered Logo Monogram */}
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
        );
    }
  };

  return (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          ref={sheetRef}
          initial={{ y: "100%", opacity: 0.9 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0.9 }}
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 34,
            mass: 0.9,
          }}
          className="fixed inset-0 z-[9999] bg-white dark:bg-[#0d0d0f] text-[#1d1d1f] dark:text-white overflow-y-auto"
        >
          {/* Top-Right Sticky Theme Toggle & Close Button */}
          <div className="fixed top-6 right-6 sm:top-8 sm:right-10 z-50 flex items-center gap-3">
            <button
              onClick={onToggleTheme}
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
                className={`absolute top-1 bottom-1 w-8 rounded-full bg-white dark:bg-white shadow-[0_2px_8px_rgba(0,0,0,0.15)] flex items-center justify-center ${
                  currentTheme === "dark" ? "right-1.5" : "left-1.5"
                }`}
              >
                {currentTheme === "dark" ? (
                  <Moon className="w-4 h-4 text-[#1d1d1f]" />
                ) : (
                  <Sun className="w-4 h-4 text-[#1d1d1f]" />
                )}
              </motion.div>
            </button>

            <button
              onClick={onClose}
              aria-label="Close project sheet"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-white/85 dark:bg-[#18181b]/90 backdrop-blur-2xl border border-black/[0.1] dark:border-white/[0.22] shadow-[0_6px_20px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.25)] text-[#1d1d1f] dark:text-white hover:scale-105 active:scale-95 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom-Right Sticky Previous / Next Project Arrows */}
          <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-10 z-50 flex items-center gap-2.5">
            <button
              onClick={() => onNavigate(-1)}
              aria-label="Previous project"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-white/85 dark:bg-[#18181b]/90 backdrop-blur-2xl border border-black/[0.1] dark:border-white/[0.22] shadow-[0_6px_20px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.25)] text-[#1d1d1f] dark:text-white hover:scale-105 active:scale-95 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate(1)}
              aria-label="Next project"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-white/85 dark:bg-[#18181b]/90 backdrop-blur-2xl border border-black/[0.1] dark:border-white/[0.22] shadow-[0_6px_20px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.25)] text-[#1d1d1f] dark:text-white hover:scale-105 active:scale-95 transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {renderCaseStudy(selectedProject)}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
