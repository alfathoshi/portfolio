"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { LiquidGlassCard, LiquidGlassPill } from "../ui/liquid-glass";

// Reusable Experience Photo Bento Card
export const ExperienceBentoCard = ({
  img,
  alt,
  pillLabel,
  dotClass,
  title,
  subtitle,
  heightClass = "h-[280px]",
  hoverTextColor = "group-hover:text-white",
  objectPosition = "object-center",
  onClick,
}: {
  img: string;
  alt: string;
  pillLabel: string;
  dotClass: string;
  title: string;
  subtitle: string;
  heightClass?: string;
  hoverTextColor?: string;
  objectPosition?: string;
  onClick?: () => void;
}) => (
  <LiquidGlassCard
    interactive
    onClick={onClick}
    className={`relative ${heightClass} p-4 sm:p-5 flex flex-col justify-between overflow-hidden group cursor-pointer select-none`}
  >
    <img
      src={img}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full object-cover ${objectPosition} transition-transform duration-700 group-hover:scale-105`}
    />
    <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/20 group-hover:from-black/90 group-hover:via-black/45 transition-colors" />

    <div className="relative z-20 flex items-center justify-between">
      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-white/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 drop-shadow-sm">
        <span>View Story</span>
        <ArrowUpRight className="w-3 h-3" />
      </span>
      <LiquidGlassPill className="dark:bg-black/55 bg-white/80">
        <span className={`h-2 w-2 rounded-full ${dotClass}`} />
        <span>{pillLabel}</span>
      </LiquidGlassPill>
    </div>

    <div className="relative z-20">
      <h3 className={`text-[15px] font-semibold text-white leading-snug ${hoverTextColor} transition-colors`}>
        {title}
      </h3>
      <p className="text-[13px] text-white/80 mt-0.5 line-clamp-1">{subtitle}</p>
    </div>
  </LiquidGlassCard>
);
