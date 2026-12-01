"use client";
import React from "react";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck, Sparkles, Mic, Layers, BookOpen, Lock, Volume2, Palette } from "lucide-react";
import { LiquidGlassPill, LiquidGlassButton } from "../ui/liquid-glass";
import { ProjectGallery } from "../ProjectGallery";
import { ProjectItem, yourSpaceScreenshots } from "@/data/projectScreenshots";

export const YourSpaceCaseStudy = ({ project }: { project: ProjectItem }) => (
  <div className="max-w-[760px] mx-auto px-6 pt-20 pb-28">
    {/* 1. Title Row + Shipped Status Pill */}
    <div>
      <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] overflow-hidden border border-black/10 dark:border-white/15 shadow-md bg-[#0f172a] shrink-0">
            <Image
              src="/AppIcon/yourspace.webp"
              alt="Your Space App Icon"
              fill
              className="object-cover"
            />
          </div>
          <h1 className="text-4xl sm:text-[50px] font-bold tracking-[-0.035em] text-[#1d1d1f] dark:text-white leading-[1.08]">
            Your Space
          </h1>
        </div>

        <LiquidGlassPill className="px-3.5 py-1.5 text-xs font-medium shrink-0">
          <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
          <span>TestFlight</span>
        </LiquidGlassPill>
      </div>

      <p className="text-[14.5px] sm:text-[16px] text-[#6e6e73] dark:text-[#86868b] mt-3 sm:mt-3.5 leading-relaxed">
        Celestial AI Journal &mdash; Making rereading and revisiting
        your journals effortless through an Obsidian-inspired
        constellation and 100% on-device AI
      </p>
    </div>

    {/* 2. Hero Showcase Banner (Placeholder Ready for Video / Screenshot) */}
    <div className="mt-10 rounded-[28px] overflow-hidden bg-[#070b1f] border border-black/[0.06] dark:border-white/[0.08] shadow-sm">
      <video
        src="/yourspace/yourspace_21x9.mp4"
        poster="/yourspace/yourspace-header-poster.webp"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-auto block mx-auto"
      />
    </div>

    {/* 3. Intro Lead Paragraph & Action Pills */}
    <div className="mt-10">
      <p className="text-[14.5px] sm:text-[15px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Built as our{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Final Challenge
        </span>{" "}
        at the Apple Developer Academy @ BINUS &mdash; Bali,{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Your Space
        </span>{" "}
        is a native iOS journaling app designed for people who love
        writing journals but find it tedious to reread and look back
        on them. Inspired by{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Obsidian&apos;s
        </span>{" "}
        connected-notes graph, Your Space turns every entry into a
        mood-shaped star inside an interactive constellation&mdash;connecting
        the dots via tags and 100% on-device Apple Intelligence so
        revisiting your memories feels engaging, effortless, and
        completely private. Focusing on UI engineering, I built the
        entry flow, the constellation interface, and unified the
        app&apos;s visual language so every screen feels seamless.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <LiquidGlassButton className="px-4 py-2 text-xs">
            <span>Join TestFlight</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </LiquidGlassButton>
        </a>
        <a
          href="https://www.lanjutbelajar.com/yourspace-privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          <LiquidGlassButton className="px-4 py-2 text-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Privacy Policy</span>
          </LiquidGlassButton>
        </a>
      </div>
    </div>

    {/* 4. Metadata Grid (Product, My role, Timeline, Skills, Architecture) */}
    <div className="my-10 py-7 border-y border-black/[0.08] dark:border-white/[0.1] space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
        <div>
          <span className="text-[#86868b] block mb-1">Product</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            iOS &amp; iPadOS App
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">My role</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            iOS UI Engineer
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Timeline</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            Sep 2026 - Nov 2026
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Skills</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px] leading-relaxed block">
            SwiftUI (Liquid Glass), Entry Flow &amp; Constellation UI,
            FoundationModels, Metal Shaders, SwiftData &amp; WidgetKit
          </span>
        </div>
      </div>

      <div className="text-xs">
        <span className="text-[#86868b] block mb-1">
          Architecture &amp; Context
        </span>
        <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
          Final Challenge &bull; Apple Developer Academy @ BINUS
          &mdash; Bali &bull; 100% On-Device Apple Intelligence
          (@Generable) + Legacy NLP Fallback &bull; Custom .metal
          Shaders &amp; Zero-G Physics &bull; Optional Personal
          iCloud Backup
        </span>
      </div>
    </div>

    {/* 5. Problem Section */}
    <div className="space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Problem: Loving Journaling, Yet Dreading the Reread
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Through multiple rounds of interviews and iterations with
        active journalers during our Final Challenge, we uncovered a
        surprising friction point: the hardest part isn&apos;t
        writing entries&mdash;it&apos;s{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          rereading them
        </span>
        . People genuinely enjoy pouring their thoughts out, yet once
        dozens of entries pile up in a flat chronological feed,
        scrolling back through walls of text feels tedious,
        overwhelming, and boring. Valuable patterns, recurring
        themes, and honest moments end up buried and rarely
        revisited.
      </p>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        At the same time, most AI journaling tools that promise
        smarter recaps rely on cloud LLMs&mdash;forcing users to
        upload their most private thoughts to external servers. We
        asked: how can we make looking back on your journals feel
        effortless, visual, and genuinely exciting, while keeping
        every single word strictly on your iPhone?
      </p>
    </div>

    {/* 6. Research & Core Insights */}
    <div className="mt-12 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Research &amp; Design Principles
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Iterative interviews with regular journalers shaped three
        foundational pillars behind Your Space:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-[#C2D8FF]/35 dark:bg-[#C2D8FF]/15 text-[#365FA8] dark:text-[#C2D8FF] flex items-center justify-center mb-3">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Obsidian-Inspired Constellations
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Inspired by Obsidian&apos;s graph view, entries become
            stars that connect the dots via tags and AI&mdash;turning
            scattered pages into a navigable sky.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-[#C2D8FF]/35 dark:bg-[#C2D8FF]/15 text-[#365FA8] dark:text-[#C2D8FF] flex items-center justify-center mb-3">
            <Palette className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Non-Boring Look-Back
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Instead of scrolling raw archives, AI distills your
            month into Monthly Constellations, Overviews, Biggest
            Themes, Emotional Landscapes, and random raw Snippets.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-[#C2D8FF]/35 dark:bg-[#C2D8FF]/15 text-[#365FA8] dark:text-[#C2D8FF] flex items-center justify-center mb-3">
            <Lock className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            100% On-Device Privacy
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Everything runs locally on the iPhone&apos;s on-device
            AI. Your entries are never sent to external servers&mdash;staying
            on your phone and optional personal iCloud backup.
          </p>
        </div>
      </div>

      {/* Pull Quote Card */}
      <div className="mt-8 p-6 rounded-[24px] bg-gradient-to-br from-[#C2D8FF]/30 to-[#C2D8FF]/[0.08] dark:from-[#C2D8FF]/[0.14] dark:to-[#C2D8FF]/[0.03] border border-[#C2D8FF]/70 dark:border-[#C2D8FF]/25">
        <p className="text-[15px] sm:text-[16px] italic leading-[1.7] text-[#1d1d1f] dark:text-[#e5e5e7]">
          &ldquo;Writing a journal is easy to love&mdash;rereading
          it shouldn&apos;t feel like a chore, and reflecting with
          AI should never mean sending your private thoughts to the
          cloud.&rdquo;
        </p>
      </div>
    </div>

    {/* 7. Solution Overview + 2x2 Feature Pill Grid */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Solution: Connect the Dots &amp; Rediscover Your Story
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Your Space reimagines journaling around the joy of looking
        back. Drawing from Obsidian&apos;s connected-thought
        philosophy, every entry ignites as a mood-shaped star inside
        a living constellation where tags and on-device AI quietly
        weave glowing links between related memories. When you want
        to reflect, local Apple Intelligence transforms your entries
        into engaging, scannable views&mdash;from your{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Monthly Constellation
        </span>
        ,{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Overview
        </span>
        ,{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Biggest Theme
        </span>
        , and{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Emotional Landscape
        </span>{" "}
        to{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Snippets
        </span>{" "}
        that randomly resurface raw sentences in your own voice.
      </p>

      {/* 2x2 Feature Pill Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
        <div className="rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.04] dark:border-white/[0.06] px-5 py-4.5 flex items-center gap-3.5">
          <Sparkles className="w-4 h-4 text-[#365FA8] dark:text-[#C2D8FF] shrink-0" />
          <span className="text-[13px] font-semibold text-[#1d1d1f] dark:text-white leading-snug">
            7-point emotion star geometry &amp; multi-mood fusion
          </span>
        </div>

        <div className="rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.04] dark:border-white/[0.06] px-5 py-4.5 flex items-center gap-3.5">
          <Lock className="w-4 h-4 text-[#365FA8] dark:text-[#C2D8FF] shrink-0" />
          <span className="text-[13px] font-semibold text-[#1d1d1f] dark:text-white leading-snug">
            100% on-device Apple Intelligence &amp; Face ID lock
          </span>
        </div>

        <div className="rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.04] dark:border-white/[0.06] px-5 py-4.5 flex items-center gap-3.5">
          <Layers className="w-4 h-4 text-[#365FA8] dark:text-[#C2D8FF] shrink-0" />
          <span className="text-[13px] font-semibold text-[#1d1d1f] dark:text-white leading-snug">
            Custom Metal shaders &amp; zero-G collision physics
          </span>
        </div>

        <div className="rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.04] dark:border-white/[0.06] px-5 py-4.5 flex items-center gap-3.5">
          <Volume2 className="w-4 h-4 text-[#365FA8] dark:text-[#C2D8FF] shrink-0" />
          <span className="text-[13px] font-semibold text-[#1d1d1f] dark:text-white leading-snug">
            Procedural synth music &amp; 1080p60 cosmic recaps
          </span>
        </div>
      </div>
    </div>

    {/* 8. Deep Dive 1: Living Star Geometry & Custom Metal Shaders */}
    <div className="mt-14 space-y-4">
      <div className="flex items-center gap-2.5">
        <Sparkles className="w-4 h-4 text-[#365FA8] dark:text-[#C2D8FF] shrink-0" />
        <h3 className="text-base sm:text-[17px] font-bold text-[#1d1d1f] dark:text-white">
          Living Star Geometry, Zero-G Skies &amp; Cosmic Shaders
        </h3>
      </div>
      <p className="text-[14px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Inside the interactive{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Mood Picker
        </span>
        , emotions dynamically morph star geometry across 4-, 6-,
        and 8-pointed stars with custom tip softness and dual-layer
        luminescence&mdash;fusing color palettes seamlessly when
        multiple feelings coexist. Saving an entry triggers a
        stitchable Metal{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Nebula Birth
        </span>{" "}
        shader with bipolar plasma jets, while deleting summons a
        gravitational-lensing{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Black Hole
        </span>
        .
      </p>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.05] dark:border-white/[0.07] p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
              <img
                src="/yourspace/yourspace-ss-1.webp"
                alt="7-Point Emotion Geometry & Multi-Mood Fusion"
                className="w-full h-auto block"
              />
            </div>
            <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
              7-Point Emotion Geometry &amp; Fusion
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
              <img
                src="/yourspace/yourspace-ss-5.webp"
                alt="Per-Entry AI Access Control"
                className="w-full h-auto block"
              />
            </div>
            <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
              Per-Entry AI Access Control
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* 9. Deep Dive 2: On-Device AI Insights, Smart Themes & Editor */}
    <div className="mt-14 space-y-4">
      <div className="flex items-center gap-2.5">
        <Mic className="w-4 h-4 text-[#365FA8] dark:text-[#C2D8FF] shrink-0" />
        <h3 className="text-base sm:text-[17px] font-bold text-[#1d1d1f] dark:text-white">
          Block Multimedia Editor, Liquid-Glass Voice &amp; Smart
          Themes
        </h3>
      </div>
      <p className="text-[14px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Whether writing at midnight or recording a voice thought on
        the walk home, the{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Block-Based Multimedia Editor
        </span>{" "}
        combines rich AttributedString highlights, AI Guiding
        Questions, and symmetrical 3-color{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Liquid-Glass Voice Waveforms
        </span>{" "}
        transcribed 100% on-device. Behind the scenes, Apple
        Intelligence groups recurring topics into{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Theme Timelines
        </span>{" "}
        and synthesizes personal Overview cards&mdash;while a
        per-entry{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          AI Access Off
        </span>{" "}
        toggle keeps sensitive thoughts completely untouched.
      </p>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.05] dark:border-white/[0.07] p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
              <img
                src="/yourspace/yourspace-ss-2.webp"
                alt="Rich Styling & 6-Color Thought Highlights"
                className="w-full h-auto block"
              />
            </div>
            <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
              Rich Styling &amp; 6-Color Highlights
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
              <img
                src="/yourspace/yourspace-ss-4.webp"
                alt="Mood Timeline & AI Smart Themes"
                className="w-full h-auto block"
              />
            </div>
            <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
              Mood Timeline &amp; Smart Themes
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* 10. Deep Dive 3: IAU Constellations, Procedural Synth Music & Widgets */}
    <div className="mt-14 space-y-4">
      <div className="flex items-center gap-2.5">
        <BookOpen className="w-4 h-4 text-[#365FA8] dark:text-[#C2D8FF] shrink-0" />
        <h3 className="text-base sm:text-[17px] font-bold text-[#1d1d1f] dark:text-white">
          88 IAU Constellations, Musical Skies &amp; Snippets
          Widgets
        </h3>
      </div>
      <p className="text-[14px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        At the close of each week and month, Your Space maps your
        completed sky to one of the{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          88 official IAU constellations
        </span>{" "}
        and visualizes your{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Emotional Landscape &amp; Weeks in Stars
        </span>{" "}
        alongside rotating Home Screen Snippets widgets. Even
        better, Your Space reads star positions to synthesize an
        original stereo melody in pure Swift and exports a shareable{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          9:16 Full HD 60 FPS video
        </span>
        .
      </p>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.05] dark:border-white/[0.07] p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
              <img
                src="/yourspace/yourspace-ss-3.webp"
                alt="Emotional Landscape & AI Reflections"
                className="w-full h-auto block"
              />
            </div>
            <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
              Emotional Landscape &amp; AI Reflections
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
              <img
                src="/yourspace/yourspace-ss-6.webp"
                alt="Listen to Your Weekly Constellation"
                className="w-full h-auto block"
              />
            </div>
            <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
              Listen to Your Weekly Constellation
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* 11. Technical Architecture & Engineering Deep-Dive */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Technical Architecture &amp; Engineering
      </h2>
      <p className="text-[14.5px] text-[#6e6e73] dark:text-[#86868b]">
        Engineered almost entirely on native Apple frameworks with
        on-device generative models, GPU shaders, procedural DSP,
        and conflict-resilient file sync.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            FoundationModels + Legacy NLP Fallback
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            Uses @Generable structured outputs with
            TranslationSession cross-language round-tripping, crisis
            safety guardrails, on-device SpeechTranscriber, and an
            automatic NaturalLanguage (NLTagger) fallback for older
            devices.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            Custom Metal Shaders &amp; Zero-G Physics
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            Hand-authored Wormhole.metal, NebulaBirth.metal, and
            BlackHole.metal shaders paired with a spatial-grid 2D
            star collision engine and velocity-scaled CoreHaptics
            transients.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            Pure-Swift PCM Synth &amp; 1080p60 Export
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            Synthesizes deterministic stereo PCM buffers (star
            Y-height to pitch, X-axis to stereo pan, emotion to
            harmonic scale) and muxes them into 60 FPS Full HD .mp4
            videos via AVAssetWriter.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            SwiftData + Coordinated iCloud Drive Sync
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            Reconciles local SwiftData models against Ubiquitous
            Documents via NSMetadataQuery and NSFileCoordinator
            using per-entry JSONs, UUID media files, last-writer-wins
            timestamps, and deletion tombstones.
          </p>
        </div>
      </div>
    </div>

    {/* 12. Visual Showcase Gallery */}
    <div className="mt-14 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
            Interface &amp; Experience Gallery
          </h2>
          <p className="text-[14.5px] text-[#6e6e73] dark:text-[#86868b] mt-1">
            Explore all 9 in-app screens spanning the constellation
            sky, multi-modal entry view, monthly IAU constellations,
            emotional landscape, smart themes, AI insights, and
            snippets.
          </p>
        </div>
        <span className="text-xs text-[#86868b] shrink-0 hidden sm:inline">
          Swipe or use arrows &rarr;
        </span>
      </div>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] p-5 sm:p-7">
        <ProjectGallery
          items={yourSpaceScreenshots}
          color="periwinkle"
          layout="portrait"
        />
      </div>
    </div>

    {/* 13. Impact & Reflection */}
    <div className="mt-14 pt-10 border-t border-black/[0.08] dark:border-white/[0.1] space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Impact: Zero-Cloud Intelligence Meets Sensory Craft
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Delivering Your Space on TestFlight united on-device
        generative AI, custom Metal shader artistry, procedural
        sound synthesis, and coordinated file sync in service of
        emotional safety. By proving that deep personal pattern
        discovery and cinema-grade polish can run 100% locally with
        zero telemetry, Your Space gives people a quiet corner of
        the universe that belongs entirely to them.
      </p>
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
