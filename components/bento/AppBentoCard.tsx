"use client";

import React, { useState } from "react";
import { projects } from "@/data";
import { shortTaglines, getProjectStatus } from "@/data/projectScreenshots";
import { LiquidGlassCard, LiquidGlassPill } from "../ui/liquid-glass";
import { AppleInlineMedia } from "../ui/apple-inline-media";

// Reusable Bento App Showcase Card supporting XL (780px), Large (520px), Medium-Large (480px), Medium (430px), and Small (240px)
export const AppBentoCard = ({
  project,
  onSelect,
  size = "large",
}: {
  project: (typeof projects)[0];
  onSelect: (project: (typeof projects)[0]) => void;
  size?: "xl" | "large" | "medium-large" | "medium" | "small";
}) => {
  const status = getProjectStatus(project);
  const isFraqments = project.title.toLowerCase() === "fraqments";
  const isKinario = project.title.toLowerCase() === "kinario";
  const isYourSpace = project.title.toLowerCase() === "your space";
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Small compact horizontal Bento card (BlooBook & Newblie — h-[240px])
  if (size === "small") {
    return (
      <LiquidGlassCard
        interactive
        onClick={() => onSelect(project)}
        className="p-4 sm:p-5 h-[240px] flex flex-row items-center justify-between gap-4 cursor-pointer group select-none"
      >
        <div className="flex flex-col justify-between h-full min-w-0 flex-1 z-20">
          <div>
            <LiquidGlassPill className="px-3 py-1 text-[11px]">
              <span className={`h-2 w-2 rounded-full ${status.dotClass}`} />
              <span>{status.label}</span>
            </LiquidGlassPill>
          </div>

          <div>
            <span className="text-[11px] font-medium text-[#6e6e73] dark:text-[#86868b] block">
              {project.tag}
            </span>
            <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-white leading-snug mt-0.5">
              {project.title}
            </h3>
            <p className="text-[13px] text-[#6e6e73] dark:text-[#86868b] mt-0.5 line-clamp-2">
              {shortTaglines[project.title] || project.tag}
            </p>
          </div>
        </div>

        {/* Right-side image container — strict boundary so image and shadow stay inside */}
        <div className="relative h-full w-[130px] sm:w-[150px] shrink-0 flex items-center justify-center z-10 p-1">
          <img
            src={project.img}
            alt={project.title}
            className="max-h-[82%] max-w-full w-auto h-auto object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:scale-[1.03] pointer-events-none"
          />
        </div>
      </LiquidGlassCard>
    );
  }

  // XL (fraqments — h-[780px]), Large (Kinario, Omawe, Nomi — h-[520px]), Medium-Large (h-[480px]) & Medium (h-[430px])
  const heightClass =
    size === "xl"
      ? "h-[780px]"
      : size === "large"
        ? "h-[520px]"
        : size === "medium-large"
          ? "h-[480px]"
          : "h-[430px]";

  return (
    <LiquidGlassCard
      interactive
      onClick={() => onSelect(project)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`p-4 sm:p-5 flex flex-col justify-between cursor-pointer group select-none ${heightClass}`}
    >
      {/* Top Bar: Tag + Status Pill */}
      <div className="relative z-20 flex items-center justify-between shrink-0">
        <span className="text-[11px] font-medium text-[#6e6e73] dark:text-[#86868b]">
          {project.tag}
        </span>
        <LiquidGlassPill>
          <span className={`h-2 w-2 rounded-full ${status.dotClass}`} />
          <span>{status.label}</span>
        </LiquidGlassPill>
      </div>

      {/* Center: Media Frame */}
      <div className="relative flex-1 min-h-0 w-full my-2 px-2 py-1 flex items-center justify-center z-10">
        {isFraqments ? (
          <AppleInlineMedia
            src="/fraqments.MOV"
            poster="/fraqments-poster.webp"
            alt="Fraqments App Preview"
            autoPlay={size === "xl"}
            playOnHover={size !== "xl"}
            isHovered={isHovered}
            loop
            muted
            className="w-full h-full"
            mediaClassName="rounded-[22px] group-hover:scale-[1.03]"
          />
        ) : isKinario ? (
          <AppleInlineMedia
            src="/kinario.MOV"
            poster="/kinario-poster.webp"
            alt="Kinario App Preview"
            playOnHover
            isHovered={isHovered}
            loop
            muted
            className="w-full h-full"
            mediaClassName="rounded-[20px] group-hover:scale-[1.03]"
          />
        ) : isYourSpace ? (
          <AppleInlineMedia
            src="/yourspace.MOV"
            poster="/yourspace/screen_record-poster.webp"
            alt="Your Space App Preview"
            autoPlay
            loop
            muted
            className="w-full h-full"
            mediaClassName="rounded-[20px] group-hover:scale-[1.03]"
          />
        ) : (
          <img
            src={project.img}
            alt={project.title}
            className={`max-h-[88%] max-w-[90%] w-auto h-auto object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:scale-[1.025] pointer-events-none ${isYourSpace ? "rounded-[22px]" : ""}`}
          />
        )}
      </div>

      {/* Minimal 2-Line Bottom Caption */}
      <div className="relative z-20 flex items-end justify-between gap-2 shrink-0">
        <div>
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white leading-snug">
            {project.title}
          </h3>
          <p className="text-[13px] text-[#6e6e73] dark:text-[#86868b] mt-0.5 line-clamp-1">
            {shortTaglines[project.title] || project.tag}
          </p>
        </div>
      </div>
    </LiquidGlassCard>
  );
};
