"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, FileText, Sparkles, Mic, Layers, Smartphone, Users, Radio } from "lucide-react";
import { LiquidGlassPill, LiquidGlassButton } from "../ui/liquid-glass";
import { AppleInlineMedia } from "../ui/apple-inline-media";
import { ProjectItem } from "@/data/projectScreenshots";

export const FraqmentsCaseStudy = ({ project, currentTheme }: { project: ProjectItem; currentTheme: string | undefined }) => (
  <div className="max-w-[760px] mx-auto px-6 pt-20 pb-28">
    {/* 1. Title Row + Shipped Status Pill */}
    <div>
      {/* HStack: App Icon + Title on left, App Store Pill on right */}
      <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] overflow-hidden border border-black/10 dark:border-white/15 shadow-md bg-white dark:bg-[#1a1a1c] shrink-0">
            <Image
              src={currentTheme === "dark" ? "/AppIcon/fraqments-dark.webp" : "/AppIcon/fraqments-light.webp"}
              alt="fraqments App Icon"
              fill
              className="object-cover"
            />
          </div>
          <h1 className="text-4xl sm:text-[50px] font-bold tracking-[-0.035em] text-[#1d1d1f] dark:text-white leading-[1.08]">
            fraqments
          </h1>
        </div>

        <LiquidGlassPill className="px-3.5 py-1.5 text-xs font-medium shrink-0">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          <span>App Store</span>
        </LiquidGlassPill>
      </div>

      {/* Subtitle underneath full-width */}
      <p className="text-[14.5px] sm:text-[16px] text-[#6e6e73] dark:text-[#86868b] mt-3 sm:mt-3.5 leading-relaxed">
        Spatial Memory &amp; Moments — Capturing and reliving
        memories in an interactive 3D constellation
      </p>
    </div>

    {/* 2. Hero Showcase Video Banner */}
    <div className="mt-10 rounded-[28px] overflow-hidden bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] shadow-sm">
      <video
        src="/fraqments_21x9.mp4"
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
        I designed and engineered{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          fraqments
        </span>{" "}
        — a native iOS spatial memory journal that transforms how
        people capture, curate, and revisit everyday moments.
        Instead of burying memories inside a flat chronological
        camera roll, fraqments turns photos, short videos, voice
        memos, and written notes into tactile fragments floating in
        an interactive 3D sphere, complete with Live Activities and
        collaborative Shared Rooms.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <LiquidGlassButton className="px-4 py-2 text-xs">
            <span>View on App Store</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </LiquidGlassButton>
        </a>
        <Link href="/privacy/fraqments" target="_blank">
          <LiquidGlassButton className="px-4 py-2 text-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Privacy Policy</span>
          </LiquidGlassButton>
        </Link>
        <Link href="/terms/fraqments" target="_blank">
          <LiquidGlassButton className="px-4 py-2 text-xs">
            <FileText className="w-3.5 h-3.5" />
            <span>Terms of Service</span>
          </LiquidGlassButton>
        </Link>
      </div>
    </div>

    {/* 4. Metadata Grid (Product, My role, Timeline, Skills, Architecture) */}
    <div className="my-10 py-7 border-y border-black/[0.08] dark:border-white/[0.1] space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
        <div>
          <span className="text-[#86868b] block mb-1">Product</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            iOS App
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">My role</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            Product Designer &amp; iOS Engineer
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Timeline</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            Sep 2026 - Oct 2026
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Skills</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px] leading-relaxed block">
            SwiftUI, SwiftData, 3D Spatial Math, ActivityKit &amp;
            WidgetKit, Supabase Realtime
          </span>
        </div>
      </div>

      <div className="text-xs">
        <span className="text-[#86868b] block mb-1">
          Architecture &amp; Context
        </span>
        <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
          Apple Developer Academy @ BINUS — Bali &bull; Offline-first
          SwiftData + Collaborative Supabase Cloud Rooms + Sign in
          with Apple
        </span>
      </div>
    </div>

    {/* 5. Problem Section */}
    <div className="space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Problem: Stopping the &lsquo;Camera Roll Graveyard&rsquo;
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        People capture thousands of photos, fleeting video clips,
        voice recordings, and quick thoughts every year—yet almost
        all of them end up buried in a linear grid between
        screenshots, receipts, and duplicates. While traditional
        journaling apps exist on the market, they demand long blocks
        of text and manual formatting that feel like homework in the
        middle of a real experience.
      </p>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Recognizing this gap, I saw an opportunity to reimagine
        memory-keeping from a static archive into a living,
        multi-sensory spatial canvas that preserves how a moment
        actually felt.
      </p>
    </div>

    {/* 6. Research & Key Insights + Quote Banner */}
    <div className="mt-12 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Research
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Exploring how people naturally document trips, hangouts, and
        daily milestones on their iPhones revealed three core
        friction points across existing tools:
      </p>

      <div className="space-y-4 pt-1">
        <div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Memories are multi-sensory, not single-medium
          </h3>
          <p className="text-[14px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6] mt-0.5">
            A single memory at the beach is often a sunset photo, a
            5-second video clip, the ambient sound of waves, and a
            short quote—yet iOS splits them into separate Photos,
            Voice Memos, and Notes apps.
          </p>
        </div>

        <div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            High capture friction breaks the moment
          </h3>
          <p className="text-[14px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6] mt-0.5">
            Stopping an ongoing hangout or trip to write a structured
            diary entry pulls users out of the very moment they want
            to remember.
          </p>
        </div>

        <div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Shared experiences get lost in chat threads
          </h3>
          <p className="text-[14px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6] mt-0.5">
            When traveling or celebrating with friends, everyone
            captures pieces of the same event on their own phones
            with no unified, real-time space to collect them
            together.
          </p>
        </div>
      </div>

      {/* Atmospheric Quote Banner (Dousan Miao Image 3 Style) */}
      <div className="relative mt-8 h-[320px] sm:h-[380px] rounded-[28px] overflow-hidden flex items-center px-8 sm:px-14">
        <Image
          src="/fraqments_problem.webp"
          alt="Memory reflection quote background"
          fill
          className="object-cover brightness-[0.45] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/30" />
        <blockquote className="relative z-10 max-w-[520px] text-2xl sm:text-[32px] font-bold tracking-[-0.025em] text-white leading-[1.22]">
          &ldquo;My camera roll has 15,000 photos, yet the moments
          that actually mattered feel buried like handing over a
          forgotten archive...&rdquo;
        </blockquote>
      </div>
    </div>

    {/* 7. Solution: 3D Memory Sphere + 2x2 Feature Pill Grid (Dousan Miao Image 4 Style) */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Solution: Your Spatial Mind in 3D
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        fraqments replaces the endless flat scroll with an
        interactive{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          3D Memory Sphere
        </span>
        . Every photo, video clip, voice memo waveform, and note
        floats as a spatial node arranged on a Fibonacci sphere with
        real 3D perspective projection, rotational inertia physics,
        and CoreMotion gyroscope tilt—so exploring your memories
        feels tactile and alive.
      </p>

      {/* Phone Mockup Container */}
      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.05] dark:border-white/[0.07] p-4 sm:p-8 flex items-center justify-center h-[500px] sm:h-[600px] relative overflow-hidden">
        <AppleInlineMedia
          src="/fraqments.MOV"
          poster="/fraqments-poster.webp"
          alt="Fraqments 3D Memory Sphere Showcase"
          autoPlay
          loop
          muted
          className="w-full h-full"
          mediaClassName="max-h-full w-auto drop-shadow-[0_16px_32px_rgba(0,0,0,0.3)]"
        />
      </div>

      {/* 2x2 Feature Pill Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
        <div className="rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.04] dark:border-white/[0.06] px-5 py-4.5 flex items-center gap-3.5">
          <Sparkles className="w-4 h-4 text-[#1d1d1f] dark:text-white shrink-0" />
          <span className="text-[13px] font-semibold text-[#1d1d1f] dark:text-white leading-snug">
            Interactive 3D Fibonacci sphere with gyroscope parallax
          </span>
        </div>

        <div className="rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.04] dark:border-white/[0.06] px-5 py-4.5 flex items-center gap-3.5">
          <Mic className="w-4 h-4 text-[#1d1d1f] dark:text-white shrink-0" />
          <span className="text-[13px] font-semibold text-[#1d1d1f] dark:text-white leading-snug">
            Multi-modal capture: Photo, Video, Voice Memo &amp; Note
          </span>
        </div>

        <div className="rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.04] dark:border-white/[0.06] px-5 py-4.5 flex items-center gap-3.5">
          <Radio className="w-4 h-4 text-[#1d1d1f] dark:text-white shrink-0" />
          <span className="text-[13px] font-semibold text-[#1d1d1f] dark:text-white leading-snug">
            Live Activities &amp; Dynamic Island for active sessions
          </span>
        </div>

        <div className="rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.04] dark:border-white/[0.06] px-5 py-4.5 flex items-center gap-3.5">
          <Users className="w-4 h-4 text-[#1d1d1f] dark:text-white shrink-0" />
          <span className="text-[13px] font-semibold text-[#1d1d1f] dark:text-white leading-snug">
            Offline SwiftData + real-time Supabase Shared Rooms
          </span>
        </div>
      </div>
    </div>

    {/* 8. Deep Dive 1: Instant Spatial Capture & Live Session Tracking (Dousan Miao Image 5 Style) */}
    <div className="mt-14 space-y-4">
      <div className="flex items-center gap-2.5">
        <Smartphone className="w-4 h-4 text-[#1d1d1f] dark:text-white shrink-0" />
        <h3 className="text-base sm:text-[17px] font-bold text-[#1d1d1f] dark:text-white">
          Instant Spatial Capture &amp; Live Session Tracking
        </h3>
      </div>
      <p className="text-[14px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Whether you want to snap a single thought or record an
        entire outing, fraqments stays out of your way. Starting an{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Active Moment Session
        </span>{" "}
        pins a live counter and quick-capture triggers directly to
        your iPhone&apos;s Dynamic Island and Lock Screen via
        ActivityKit—allowing you to capture up to 15 fragments
        (photos, 5-second videos, voice waveforms, or pastel notes)
        continuously as the moment unfolds.
      </p>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.05] dark:border-white/[0.07] p-6 sm:p-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center">
          <div className="w-[230px] sm:w-[260px] rounded-[24px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
            <img
              src="/fragments_2.webp"
              alt="Instant Spatial Capture"
              className="w-full h-auto block"
            />
          </div>
          <div className="w-[230px] sm:w-[260px] rounded-[24px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
            <img
              src="/fragments_5.webp"
              alt="Live Session Tracking"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </div>
      <p className="text-[11.5px] text-[#86868b] flex items-center gap-1.5">
        <span>&#9432;</span>
        <span>
          Custom camera, voice memo recorder, and Live Activity
          session tracking work seamlessly in one unified capture
          sheet.
        </span>
      </p>
    </div>

    {/* 9. Deep Dive 2: Curated Moment Folders & Interactive Bento Grid */}
    <div className="mt-14 space-y-4">
      <div className="flex items-center gap-2.5">
        <Layers className="w-4 h-4 text-[#1d1d1f] dark:text-white shrink-0" />
        <h3 className="text-base sm:text-[17px] font-bold text-[#1d1d1f] dark:text-white">
          Curated Moment Folders, Widget Grid &amp; Shared Rooms
        </h3>
      </div>
      <p className="text-[14px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Saved sessions become tactile{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Moment Folders
        </span>{" "}
        with customizable glassmorphic pockets and color palettes.
        Opening a Moment reveals an interactive widget grid where
        you can play audio waveforms inline, watch looping video
        fragments, read notes, and drag to rearrange cards freely.
        With{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Shared Rooms
        </span>
        , friends can join via a secure 6-character code using Sign
        in with Apple to contribute fragments to the same space in
        real time.
      </p>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.05] dark:border-white/[0.07] p-6 sm:p-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center">
          <div className="w-[230px] sm:w-[260px] rounded-[24px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
            <img
              src="/fragments_3.webp"
              alt="Curated Moments Folders"
              className="w-full h-auto block"
            />
          </div>
          <div className="w-[230px] sm:w-[260px] rounded-[24px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
            <img
              src="/fragments_4.webp"
              alt="Interactive Widget Grid & Shared Rooms"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </div>
      <p className="text-[11.5px] text-[#86868b] flex items-center gap-1.5">
        <span>&#9432;</span>
        <span>
          Personal Moments stay 100% offline on-device via
          SwiftData, while Shared Rooms sync instantaneously via
          Supabase Realtime.
        </span>
      </p>
    </div>

    {/* 10. Impact Section + Footer Monogram */}
    <div className="mt-14 pt-10 border-t border-black/[0.08] dark:border-white/[0.1] space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Impact: Privacy-First Spatial Craft
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Shipping fraqments brought together custom 3D spatial
        rendering, native iOS system extensions (WidgetKit &amp;
        ActivityKit), and a transparent dual-storage architecture.
        Every personal memory remains strictly on-device with zero
        third-party tracking, while collaborative rooms use
        cryptographically random 6-character join codes and verified
        Apple credentials.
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
