"use client";
import React from "react";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck, Sparkles, Layers, Smartphone, BookOpen, Camera, Languages } from "lucide-react";
import { LiquidGlassPill, LiquidGlassButton } from "../ui/liquid-glass";
import { ProjectGallery } from "../ProjectGallery";
import { ProjectItem, newblieScreenshots } from "@/data/projectScreenshots";

export const NewblieCaseStudy = ({ project, currentTheme }: { project: ProjectItem; currentTheme: string | undefined }) => (
  <div className="max-w-[760px] mx-auto px-6 pt-20 pb-28">
    {/* 1. Title Row + TestFlight Status Pill */}
    <div>
      {/* HStack: App Icon + Title on left, TestFlight Pill on right */}
      <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] overflow-hidden border border-black/10 dark:border-white/15 shadow-md bg-white dark:bg-[#1a1a1c] shrink-0">
            <Image
              src={currentTheme === "dark" ? "/AppIcon/newblie-dark.webp" : "/AppIcon/newblie-light.webp"}
              alt="Newblie App Icon"
              fill
              className="object-cover"
            />
          </div>
          <h1 className="text-4xl sm:text-[50px] font-bold tracking-[-0.035em] text-[#1d1d1f] dark:text-white leading-[1.08]">
            Newblie
          </h1>
        </div>

        <LiquidGlassPill className="px-3.5 py-1.5 text-xs font-medium shrink-0">
          <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
          <span>TestFlight</span>
        </LiquidGlassPill>
      </div>

      {/* Subtitle underneath full-width */}
      <p className="text-[14.5px] sm:text-[16px] text-[#6e6e73] dark:text-[#86868b] mt-3 sm:mt-3.5 leading-relaxed">
        Conversational Balinese Phrasebook — An interactive language companion empowering newcomers and travelers to speak colloquial Balinese with confidence
      </p>
    </div>

    {/* 2. Hero Showcase Banner */}
    <div className="mt-10 rounded-[28px] overflow-hidden bg-gradient-to-br from-amber-500/[0.08] via-orange-500/[0.04] to-rose-500/[0.08] border border-black/[0.06] dark:border-white/[0.08] p-6 sm:p-10 flex items-center justify-center">
      <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
        <img
          src="/project5.webp"
          alt="Newblie 3D Flashcard Stack - Balinese Vocabulary"
          className="w-full h-auto object-contain rounded-[28px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.25)] dark:drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
        />
      </div>
    </div>

    {/* 3. Intro Lead Paragraph & Action Pills */}
    <div className="mt-10">
      <p className="text-[14.5px] sm:text-[15px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Built as my initial solo project at the{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Apple Developer Academy @ BINUS — Bali
        </span>{" "}
        in March 2026, <span className="font-medium text-[#1d1d1f] dark:text-white">Newblie</span> was born from my firsthand experience moving to Bali as a newcomer. While millions of travelers and students arrive on the island each year, native Balinese (<em>Basa Bali</em>) remains an intimidating linguistic puzzle with complex social registers. Newblie demystifies everyday Balinese conversation into tactile, bite-sized 3D flashcards, structured situational categories, and an expandable personal dictionary—making cultural connection natural and fun.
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
            Product Designer &amp; iOS Engineer
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Timeline</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            Mar 2026 – Mar 2026
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Skills</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px] leading-relaxed block">
            SwiftUI, SwiftData, Gesture Physics, Custom 3D Stack Math, Glassmorphism
          </span>
        </div>
      </div>

      <div className="text-xs">
        <span className="text-[#86868b] block mb-1">
          Architecture &amp; Context
        </span>
        <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
          Apple Developer Academy Bali &bull; Solo Engineering &bull; Dynamic 3-Card Stack Layering with Ejection Momentum &bull; Declarative SwiftData Seeding &bull; Zero-Network 100% Offline Resilience
        </span>
      </div>
    </div>

    {/* 5. Problem Section */}
    <div className="space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        The Cultural Disconnect: Lost in the Island of the Gods
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Bali is globally renowned for its spiritual warmth, temples, and vibrant community life. Yet millions of newcomers, remote workers, and exchange students inevitably find themselves stranded inside an English or Indonesian linguistic bubble, missing out on deep, reciprocal connections with local Balinese residents.
      </p>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Commercial language platforms like Duolingo prioritize major national languages, completely bypassing regional indigenous tongues like <em>Basa Bali</em>. When resources do exist, they are either academic linguistics papers detailing archaic high-Balinese court etiquette or stiff phrasebooks filled with ceremonial formulas that locals rarely speak in daily coffee shops (*warungs*). Newcomers need immediate, casual conversational vocabulary—knowing how to greet an elder (*Om Swastyastu*), say thank you with warmth (*Matur suksma*), or invite friends out for coffee (*Ngopi bareng*)—without drowning in grammatical intimidation.
      </p>
    </div>

    {/* 6. Philosophy & Approach */}
    <div className="mt-12 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Design Philosophy: Casual, Cultural, Contextual
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Newblie approaches language learning not as a chore of rote memorization, but as an open passport to genuine island hospitality:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
            <Languages className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Tactile Micro-Learning
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Replacing dense textbooks with bite-sized, 30-second card sessions that can be swiped through while waiting for coffee or commuting.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
            <BookOpen className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Situational Daily Clusters
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Phrases categorized by real-world contexts: respectful greetings, polite bargaining, directions, and casual youth slang.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Living User Dictionary
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Language evolves on the street. Users can easily photograph local signs or add new colloquialisms heard from neighbors directly into their personal lexicon.
          </p>
        </div>
      </div>

      {/* Pull Quote Card */}
      <div className="mt-8 p-6 rounded-[24px] bg-gradient-to-br from-amber-500/[0.08] to-orange-500/[0.03] border border-amber-500/20">
        <p className="text-[15px] sm:text-[16px] italic leading-[1.7] text-[#1d1d1f] dark:text-[#e5e5e7]">
          &ldquo;Speaking even just three words of native Balinese with a warm smile instantly turns you from a bystander into a welcomed friend.&rdquo;
        </p>
      </div>
    </div>

    {/* 7. Key Features */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Core Experience: From 3D Card Stacks to Pocket Dictionaries
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Newblie combines playful micro-interactions with structured cultural utility across four interconnected modules:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <Layers className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              Gesture-Driven 3D Card Stack
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            An interactive flashcard stack simulating physical card depth. Cards display vibrant cultural artwork, Balinese phrases, English contextual definitions, and category badges with smooth spring physics.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              8 Practical Situational Clusters
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            Phrases grouped into essential everyday themes: Greetings (*Om Swastyastu*), Polite (*Matur suksma*), Conversation (*Kenken kabare?*), Questions (*Napi, Dija, Kuda*), Daily Life (*Melali, Ngopi*), and Street Slang.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <Camera className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              Personal Lexicon Builder
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            A native sheet interface allowing learners to record new words encountered on temple signs or local menus, attach custom photos from their camera roll, and tag appropriate categories.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <Smartphone className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              Floating Glass Dock Navigation
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            A compact, liquid-glass capsule tab bar anchored at the bottom of the screen, providing one-thumb switching between the active flashcard practice deck and the dictionary directory.
          </p>
        </div>
      </div>
    </div>

    {/* 8. Technical Engineering & Architecture */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Engineering Deep Dive: 3D Stack Geometry &amp; SwiftData Persistence
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        As a solo project, Newblie served as an intensive testbed for mastering Apple&apos;s latest SwiftUI gesture models and modern SwiftData persistence:
      </p>

      <div className="space-y-4 pt-1">
        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-2">
            <Layers className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
              Dynamic 3-Card Stack Geometry &amp; Rotation Momentum
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6]">
            In <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-300">VocabularyView</code>, rendering an endless flashcard deck smoothly on older devices requires windowed rendering. I restricted live view instantiations to the top 3 cards (<code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-300">cardStack.prefix(3)</code>), mathematically scaling each subsequent card by <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-300">1 - CGFloat(index) * 0.05</code> and offsetting it vertically by <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-300">CGFloat(index) * -36</code>. Drag gestures calculate dynamic angular rotation (<code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-300">dragOffset.width / 20</code>), triggering a smooth ejection at a 120pt threshold and recirculating the card to the back of the deck.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
              Declarative SwiftData Seeding &amp; 100% Offline Readiness
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6]">
            Travelers and field volunteers frequently experience spotty cellular connectivity in rural Bali. I engineered <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-300">VocabularyData.seedVocabularyIfNeeded</code> using Apple&apos;s <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-300">FetchDescriptor&lt;Vocabulary&gt;()</code>. On first launch, the app verifies local database state and seeds curated vocabulary bundles into on-device encrypted storage in under 50 milliseconds, guaranteeing instant, reliable offline access.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-2">
            <Smartphone className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
              Reactive Scroll Geometry Coordination
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6]">
            In <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-300">DictionaryView</code>, I utilized SwiftUI&apos;s modern <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-300">.onScrollGeometryChange</code> API. By tracking real-time content scroll coordinates, the large header typography smoothly collapses and transitions opacity without hitching, while category headers remain pinned for swift alphabetical skimming.
          </p>
        </div>
      </div>
    </div>

    {/* 9. Screenshot Gallery Showcase */}
    <div className="mt-14 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
            In-App Visual Showcase
          </h2>
          <p className="text-[14.5px] text-[#6e6e73] dark:text-[#86868b] mt-1">
            Explore the primary interface powering Newblie&apos;s conversational learning experience
          </p>
        </div>
        <span className="text-xs text-[#86868b] shrink-0 hidden sm:inline">
          Swipe or use arrows &rarr;
        </span>
      </div>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] p-5 sm:p-7">
        <ProjectGallery items={newblieScreenshots} color="amber" layout="portrait" />
      </div>
    </div>

    {/* 10. Outro Action Pills */}
    <div className="mt-14 space-y-4">
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Newblie represents where my Apple Developer Academy journey started: taking a personal cultural friction point, exploring native Apple frameworks, and engineering an empathetic, tactile software solution that brings people closer together.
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
