"use client";
import React from "react";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck, Sparkles, Layers, Smartphone, BookOpen, Camera, Palette, Scissors } from "lucide-react";
import { LiquidGlassPill, LiquidGlassButton } from "../ui/liquid-glass";
import { ProjectGallery } from "../ProjectGallery";
import { ProjectItem, bloobookScreenshots } from "@/data/projectScreenshots";

export const BlooBookCaseStudy = ({ project }: { project: ProjectItem }) => (
  <div className="max-w-[760px] mx-auto px-6 pt-20 pb-28">
    {/* 1. Title Row + TestFlight Status Pill */}
    <div>
      {/* HStack: App Icon + Title on left, TestFlight Pill on right */}
      <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] overflow-hidden border border-black/10 dark:border-white/15 shadow-md bg-white dark:bg-[#1a1a1c] shrink-0">
            <Image
              src="/AppIcon/bloobook.webp"
              alt="BlooBook App Icon"
              fill
              className="object-cover"
            />
          </div>
          <h1 className="text-4xl sm:text-[50px] font-bold tracking-[-0.035em] text-[#1d1d1f] dark:text-white leading-[1.08]">
            BlooBook
          </h1>
        </div>

        <LiquidGlassPill className="px-3.5 py-1.5 text-xs font-medium shrink-0">
          <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
          <span>TestFlight</span>
        </LiquidGlassPill>
      </div>

      {/* Subtitle underneath full-width */}
      <p className="text-[14.5px] sm:text-[16px] text-[#6e6e73] dark:text-[#86868b] mt-3 sm:mt-3.5 leading-relaxed">
        Digital Polaroid &amp; Stamp Scrapbook — Transforming scattered smartphone snapshots into tactile vintage polaroids, perforated stamps, and shareable collaged memory books
      </p>
    </div>

    {/* 2. Hero Showcase Banner */}
    <div className="mt-10 rounded-[28px] overflow-hidden bg-gradient-to-br from-sky-500/[0.08] via-indigo-500/[0.04] to-amber-500/[0.08] border border-black/[0.06] dark:border-white/[0.08] p-6 sm:p-10 flex items-center justify-center">
      <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
        <img
          src="/bloobook_6.webp"
          alt="BlooBook Free-Form Scrapbook Canvas Workspace"
          className="w-full h-auto object-contain rounded-[28px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.25)] dark:drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
        />
      </div>
    </div>

    {/* 3. Intro Lead Paragraph & Action Pills */}
    <div className="mt-10">
      <p className="text-[14.5px] sm:text-[15px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Built at the{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Apple Developer Academy @ BINUS — Bali
        </span>{" "}
        in April 2026, <span className="font-medium text-[#1d1d1f] dark:text-white">BlooBook</span> is a native iOS tactile scrapbooking application designed to revive the lost art of analog memory preservation. While modern smartphone camera rolls act as digital graveyards of thousands of forgotten photos, BlooBook reimagines everyday moments as physical artifacts: framing snapshots within vintage polaroids and perforated postage stamps, arranging them freely across textured paper canvases with fluid multi-touch gestures, and rendering high-resolution printable collages via Apple&apos;s ImageRenderer.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <LiquidGlassButton className="px-4 py-2 text-xs">
            <span>View on TestFlight</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </LiquidGlassButton>
        </a>
      </div>
    </div>

    {/* 4. Metadata Grid */}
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
            iOS Engineer
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Timeline</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            Apr 2026 – Apr 2026
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Skills</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px] leading-relaxed block">
            SwiftUI, SwiftData, AVFoundation, CoreGraphics, ImageRenderer, Gesture Physics
          </span>
        </div>
      </div>

      <div className="text-xs">
        <span className="text-[#86868b] block mb-1">
          Architecture &amp; Context
        </span>
        <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
          Apple Developer Academy Bali &bull; Simultaneous 3-Way Gesture Engine (Pan + Pinch + Rotate) + Sub-Pixel Cutout Framing Geometry + Magnetic Trash Snapping with Haptic Feedback + ImageRenderer High-Res Export + Local-First SwiftData Persistence
        </span>
      </div>
    </div>

    {/* 5. Problem Section */}
    <div className="space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        The Camera Roll Paradox: Endless Photos, Zero Emotional Resonance
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Smartphones have made capturing photos virtually frictionless. We snap thousands of coffee cups, team milestones, sunsets, and candid memories. Yet, our camera rolls have become chaotic, uncurated archives where genuine moments are buried beneath receipts, screenshots, and hundreds of near-identical bursts.
      </p>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Physical scrapbooks, instant polaroid films, and philatelic stamp albums once provided a deeply human, deliberate ritual: printing photos, trimming edges, decorating with stickers, and penning heartfelt notes in margins. But physical crafts are expensive, cumbersome to carry, and impossible to duplicate or share instantly with friends. Meanwhile, existing mobile photo apps enforce rigid, algorithmic grid feeds or sterile template slots that drain the playful intimacy out of personal storytelling.
      </p>
    </div>

    {/* 6. Philosophy & Tactile Design */}
    <div className="mt-12 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Design Philosophy: Tactile Nostalgia in the Digital Era
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        BlooBook bridges the sensory delight of analog memory books with the fluid ergonomics of modern iOS software:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-3">
            <Scissors className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Artifacts Over Pixels
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Treating photos not as flat screen pixels, but as physical paper artifacts with realistic drop-shadows, serrated stamp edges, and dimensional paper texture.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-3">
            <Palette className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Free-Form Expression
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            No rigid slot templates. Users place, scale, rotate, and overlap photos, stickers, and custom typographic thoughts anywhere across the canvas.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-3">
            <BookOpen className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Curated Journal Binders
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Replacing endless scrolling with intentional themed albums—allowing users to bind specific trips, team milestones, and seasons into dedicated keepsake books.
          </p>
        </div>
      </div>

      {/* Pull Quote Card */}
      <div className="mt-8 p-6 rounded-[24px] bg-gradient-to-br from-sky-500/[0.08] to-indigo-500/[0.03] border border-sky-500/20">
        <p className="text-[15px] sm:text-[16px] italic leading-[1.7] text-[#1d1d1f] dark:text-[#e5e5e7]">
          &ldquo;Memories are meant to be felt, arranged, and cherished—not buried under an infinite scroll of camera roll duplicates.&rdquo;
        </p>
      </div>
    </div>

    {/* 7. Key Product Features */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        The Creative Studio: From Real-Time Lens to Multi-Touch Canvas
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        BlooBook reimagines the end-to-end photography workflow into an intuitive, tactile crafting process:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <Camera className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              Real-Time Stamp Viewfinder
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            A custom AVFoundation camera stream with a live perforated stamp overlay, letting users frame real-world moments directly through the serrated cutout before tapping the shutter.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              6 Authentic Frame Geometries
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            Choose from 3 perforated stamp formats (portrait, landscape, square) and 3 vintage polaroid frames (classic square, wide cinematic, and pocket mini) calculated with sub-pixel margin math.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              Sticker Packs &amp; Typography Notes
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            Decorate scrapbooks with handcrafted stickers (including playful team memes, good-vibes stamps, and pets), alongside custom typographic stickers to chronicle dates, locations, and reflections.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <ArrowUpRight className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              ImageRenderer High-Res Export
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            Flatten layered vector graphics, textured papers, and raster images into uncompressed high-resolution art prints ready for AirDrop, Instagram Stories, or physical photo printing.
          </p>
        </div>
      </div>
    </div>

    {/* 8. Technical Engineering & Architecture */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Engineering Deep Dive: Simultaneous Gestures &amp; Tactile Physics
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Building a digital canvas that feels as natural as arranging real photos on a physical desk requires meticulous interaction math and state management:
      </p>

      <div className="space-y-4 pt-1">
        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-2">
            <Smartphone className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
              Simultaneous 3-Way Gesture Pipeline &amp; Scale Damping
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6]">
            In SwiftUI, combining <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-sky-600 dark:text-sky-300">DragGesture()</code>, <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-sky-600 dark:text-sky-300">MagnificationGesture()</code>, and <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-sky-600 dark:text-sky-300">RotationGesture()</code> simultaneously frequently suffers from coordinate drift when objects are scaled. I engineered a translation damping formula: <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-sky-600 dark:text-sky-300">damping = 1 / sqrt(max(photo.scale, 0.5))</code>, ensuring smooth, predictable 1:1 finger tracking regardless of whether a stamp is scaled down or zoomed to 300%.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
              Magnetic Trash Snapping with Haptic Physics
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6]">
            To make deleting canvas items tactile yet protective against accidental loss, dragging over the trash icon triggers an expanded hit-test rect (<code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-sky-600 dark:text-sky-300">trashFrame.insetBy(dx: -20, dy: -150)</code>). Entering the zone fires a medium haptic pulse (<code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-sky-600 dark:text-sky-300">UIImpactFeedbackGenerator</code>), shrinks the item to 50% scale, and applies linear interpolation (<code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-sky-600 dark:text-sky-300">lerp = 0.2</code>) pulling the element magnetically toward the bin center.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
              Local-First SwiftData Architecture &amp; Alpha Compression
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6]">
            Managing multiple photo layers on mobile requires strict memory safeguards. We modeled a relational SwiftData hierarchy (<code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-sky-600 dark:text-sky-300">Album &rarr; Photo &rarr; Memory</code>) with automatic cascade deletions. When saving, an alpha-aware compressor inspects CGImage channel headers—preserving lossless PNG transparency for perforated stamps while compressing solid camera frames to 70% quality JPEG, keeping local storage lightweight and fast.
          </p>
        </div>
      </div>
    </div>

    {/* 9. Screenshot Gallery Showcase */}
    <div className="mt-14 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
            In-App Visual Showcase
          </h2>
          <p className="text-[14.5px] text-[#6e6e73] dark:text-[#86868b] mt-1">
            Explore the 6 key interfaces powering BlooBook&apos;s tactile scrapbooking experience
          </p>
        </div>
        <span className="text-xs text-[#86868b] shrink-0 hidden sm:inline">
          Swipe or use arrows &rarr;
        </span>
      </div>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] p-5 sm:p-7">
        <ProjectGallery items={bloobookScreenshots} color="sky" layout="portrait" />
      </div>
    </div>

    {/* 10. Outro Action Pills */}
    <div className="mt-14 space-y-4">
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        BlooBook demonstrates that software can celebrate the warmth, imperfection, and tactile satisfaction of analog hobbies. By pairing native Apple graphics technologies with thoughtful gesture physics, BlooBook turns digital memory collection back into a joyful, personal craft.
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
