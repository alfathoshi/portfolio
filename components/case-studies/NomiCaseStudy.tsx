"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageSquare, ArrowUpRight, ShieldCheck, Sparkles, Smartphone, Users, BookOpen, Heart, Lock, Volume2 } from "lucide-react";
import { LiquidGlassPill, LiquidGlassButton } from "../ui/liquid-glass";
import { ProjectGallery } from "../ProjectGallery";
import { ProjectItem, nomiScreenshots } from "@/data/projectScreenshots";

export const NomiCaseStudy = ({ project, currentTheme }: { project: ProjectItem; currentTheme: string | undefined }) => (
  <div className="max-w-[760px] mx-auto px-6 pt-20 pb-28">
    {/* 1. Title Row + TestFlight Status Pill */}
    <div>
      {/* HStack: App Icon + Title on left, TestFlight Pill on right */}
      <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] overflow-hidden border border-black/10 dark:border-white/15 shadow-md bg-white dark:bg-[#1a1a1c] shrink-0">
            <Image
              src={currentTheme === "dark" ? "/AppIcon/nomi-dark.webp" : "/AppIcon/nomi-light.webp"}
              alt="Nomi App Icon"
              fill
              className="object-cover"
            />
          </div>
          <h1 className="text-4xl sm:text-[50px] font-bold tracking-[-0.035em] text-[#1d1d1f] dark:text-white leading-[1.08]">
            Nomi
          </h1>
        </div>

        <LiquidGlassPill className="px-3.5 py-1.5 text-xs font-medium shrink-0">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          <span>App Store</span>
        </LiquidGlassPill>
      </div>

      {/* Subtitle underneath full-width */}
      <p className="text-[14.5px] sm:text-[16px] text-[#6e6e73] dark:text-[#86868b] mt-3 sm:mt-3.5 leading-relaxed">
        Interactive Body Safety &amp; Child Sex Education — Empowering children aged 6–9 with bodily autonomy, boundaries, and safe-touch literacy through gamified storytelling
      </p>
    </div>

    {/* 2. Hero Showcase Banner */}
    <div className="mt-10 rounded-[28px] overflow-hidden bg-gradient-to-br from-violet-500/[0.08] via-purple-500/[0.04] to-pink-500/[0.08] border border-black/[0.06] dark:border-white/[0.08] p-4 sm:p-8 flex items-center justify-center">
      <div className="relative w-full max-w-[680px]">
        <img
          src="/nomi_6.webp"
          alt="Nomi Level 1 Storybook - The Swimsuit Rule"
          className="w-full h-auto object-contain rounded-[20px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.25)] dark:drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
        />
      </div>
    </div>

    {/* 3. Intro Lead Paragraph & Action Pills */}
    <div className="mt-10">
      <p className="text-[14.5px] sm:text-[15px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        I led the iOS and interaction engineering for{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Nomi
        </span>{" "}
        at the Apple Developer Academy @ BINUS — Bali. Nomi addresses one of the most critical yet deeply stigmatized challenges in Indonesian and Southeast Asian parenting: introducing child body safety, personal boundaries, and safe-touch literacy without fear, awkwardness, or cultural taboo. Built around proven pedagogical frameworks such as the Swimsuit Rule, Nomi pairs interactive illustrated storybooks, tactile drag-and-drop boundary sorting, voice-guided scenario quizzes, and a PIN-protected Parent Dashboard to empower children with confidence while opening trusted communication channels at home.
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
        <Link href="/privacy/nomi" target="_blank">
          <LiquidGlassButton className="px-4 py-2 text-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Privacy Policy</span>
          </LiquidGlassButton>
        </Link>
      </div>
    </div>

    {/* 4. Metadata Grid */}
    <div className="my-10 py-7 border-y border-black/[0.08] dark:border-white/[0.1] space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
        <div>
          <span className="text-[#86868b] block mb-1">Product</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            iPadOS &amp; iOS App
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
            May 2026 – Jun 2026
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Skills</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px] leading-relaxed block">
            SwiftUI, SwiftData, AVFoundation, Lottie, FlowLayout, Interactive Audio Synthesis
          </span>
        </div>
      </div>

      <div className="text-xs">
        <span className="text-[#86868b] block mb-1">
          Architecture &amp; Context
        </span>
        <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
          Apple Developer Academy @ BINUS — Bali &bull; Swimsuit Rule Curriculum + 5-Level Gamified Roadmap + Dual-Persona UX (Child Interactive Mode + PIN-Protected Parent Zone) + Zero-Tracking SwiftData Architecture
        </span>
      </div>
    </div>

    {/* 5. Problem Section */}
    <div className="space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        The Dangerous Silence: Why Child Body Safety Is Left Untaught
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        In Indonesia and across Southeast Asia, conversations regarding human anatomy, bodily autonomy, and sex education remain heavily shrouded in cultural discomfort and taboo. Many families avoid the topic altogether until adolescence, believing that discussing private parts will prematurely sexualize young children or introduce awkward family dynamics.
      </p>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        When instructional materials do exist, they typically swing between two counterproductive extremes: overly clinical medical terminology that alienates 6-year-old readers, or fear-driven warnings that cause paralyzing anxiety rather than healthy self-advocacy. Crucially, this informational silence is precisely what predators exploit: without concrete, age-appropriate vocabulary to identify boundary violations, children often mistake coercion for obedience and internalize abusive touch as their own fault.
      </p>
    </div>

    {/* 6. Research & Pedagogical Framework */}
    <div className="mt-12 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Pedagogical Foundation: Concrete Boundaries &amp; Shame-Free Literacy
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        To craft an effective educational tool for early childhood, we synthesized clinical research from pediatric safeguarding organizations and developmental psychology into four core pillars:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              1. The Swimsuit Rule
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            A concrete visual heuristic universally understood by children: any part of the body covered by swimwear belongs exclusively to the child and cannot be touched, seen, or photographed by anyone else without legitimate health reasons.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <BookOpen className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              2. Concrete Operational Learning (Ages 6–9)
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            Children at this stage cannot digest abstract legal definitions of consent. They require tactile interactions, visual classification puzzles, and relatable storybook animal companions—Nomi the hedgehog and Pip the turtle—to anchor complex social concepts.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <Heart className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              3. The Absolution Principle (&ldquo;Never Your Fault&rdquo;)
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            Predators weaponize secrecy and false guilt. Nomi systematically teaches children that if someone touches their private parts or asks them to keep an uncomfortable secret, the blame rests entirely on the boundary-breaker—never the child.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-1.5">
            <Users className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
              4. The Trusted Adult Safety Circle
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6]">
            Safety education is ineffective without clear recourse. The curriculum coaches children to identify 3 to 5 real-world adults (parents, trusted teachers, school counselors) whom they can approach immediately whenever feeling uneasy.
          </p>
        </div>
      </div>

      {/* Pull Quote Card */}
      <div className="mt-8 p-6 rounded-[24px] bg-gradient-to-br from-purple-500/[0.08] to-pink-500/[0.03] border border-purple-500/20">
        <p className="text-[15px] sm:text-[16px] italic leading-[1.7] text-[#1d1d1f] dark:text-[#e5e5e7]">
          &ldquo;Children do not need to be terrified into safety. When equipped with age-appropriate language, clear boundaries, and unconditional trust, safety becomes an empowering habit rather than a source of fear.&rdquo;
        </p>
      </div>
    </div>

    {/* 7. The Solution: A 5-Level Gamified Journey */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        The 5-Level Adventure: From Storytelling to Trust Contract
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Rather than a passive e-book, Nomi engages young learners through an interactive 5-level winding progression map where each chapter addresses a progressive layer of bodily autonomy:
      </p>

      <div className="space-y-3.5 pt-1">
        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
              Level 1 &bull; Storybook
            </span>
            <span className="text-xs text-[#86868b]">My Body &amp; Swimsuit Rule</span>
          </div>
          <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Landscape Interactive Storybook
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            Young readers meet Nomi the hedgehog and Pip the turtle in an illustrated landscape storybook. Supported by localized voice acting and tap-to-listen narration, the chapter introduces the foundational concept: <em>&ldquo;The parts your swimsuit covers belong only to you.&rdquo;</em>
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
              Level 2 &bull; Interactive Anatomy
            </span>
            <span className="text-xs text-[#86868b]">Body Map</span>
          </div>
          <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Flip-Card Anatomy &amp; Boundary Discovery
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            Children tap interactive body zones to reveal flip cards that explain private versus public parts in proper, respectful terminology. Normalizing anatomical names eliminates the secrecy and shame frequently exploited in grooming.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
              Level 3 &bull; Sorting Game
            </span>
            <span className="text-xs text-[#86868b]">Tactile Classification</span>
          </div>
          <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Safe vs. Unsafe Touch Drag-and-Drop
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            A tactile game where children drag illustrated gesture cards (e.g., friendly high-fives, doctor check-ups with parents present, or secret touches that feel uncomfortable) into appropriate buckets, building muscle memory around bodily comfort cues.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
              Level 4 &bull; Scenario Quiz
            </span>
            <span className="text-xs text-[#86868b]">Voice &amp; Action</span>
          </div>
          <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Real-World Decision Scenarios: Saying &ldquo;NO!&rdquo;
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            Children navigate illustrated dilemmas—such as an unfamiliar adult offering rides or asking for secret photos. The game guides players to select the three vital steps: shouting a firm, loud &ldquo;NO!&rdquo;, running toward safety, and telling a trusted adult.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
              Level 5 &bull; Safety Contract
            </span>
            <span className="text-xs text-[#86868b]">Bonding Ritual</span>
          </div>
          <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Digital Pinky Promise &amp; Caregiver Pact
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            The journey culminates in a digital pinky promise where child and parent place their fingers on the screen together. The animation seals a solemn pact: the child promises never to keep body secrets, and the caregiver promises to always listen and believe them without anger.
          </p>
        </div>
      </div>
    </div>

    {/* 8. Dual Persona Architecture: PIN-Protected Parent Dashboard */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Dual-Persona Design: The PIN-Protected Parent Dashboard
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Educational apps aimed solely at children frequently fail because they leave parents in the dark. Nomi bridges this gap by introducing a dedicated Parent Zone locked behind a custom mathematical PIN pad, preventing accidental child intrusion while equipping caregivers with crucial tools:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3">
            <Lock className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Child Safeguarding PIN
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Guarantees the learning space belongs to the child while providing an adult-only sanctuary for sensitive progress data and educational strategy.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Milestone &amp; Quiz Tracking
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Inspect completed levels, quiz accuracy, and topics explored per child profile, identifying areas where children need reassurance.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3">
            <MessageSquare className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Conversation Starter Guides
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Curated parent scripts and guided talking points that help moms and dads facilitate healthy, shame-free conversations at home without awkwardness.
          </p>
        </div>
      </div>
    </div>

    {/* 9. Technical Architecture */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Technical Engineering: Privacy-by-Design &amp; Accessibility
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Developing software for young children demands the highest standards of data ethics, privacy compliance, and tactile ergonomics. As lead developer, I engineered three primary architectural foundations:
      </p>

      <div className="space-y-4 pt-1">
        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
              100% Offline SwiftData Architecture (Zero-PII Compliance)
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6]">
            Child safety begins with data sovereignty. Nomi incorporates zero third-party telemetry, zero external advertising SDKs, and zero cloud accounts. Using Apple&apos;s modern <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-purple-600 dark:text-purple-300">SwiftData</code> framework, child profiles (<code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-purple-600 dark:text-purple-300">ChildProfile</code>), unlocked adventure levels, and pinky promise tokens are stored strictly within the device&apos;s encrypted local container, exceeding strict COPPA and App Store Kids guidelines.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-2">
            <Smartphone className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
              Dynamic Multi-Orientation View Management
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6]">
            While the adventure hub and parent zones utilize vertical navigation suited for one-handed handheld usage, the Level 1 storybook requires an expansive 16:9 landscape canvas for rich panoramic illustrations. We engineered an orientation-aware view lifecycle coordinator that programmatically locks or allows landscape mode across specific navigation stacks without visual stuttering or UI hierarchy collapse.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2 mb-2">
            <Volume2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
              AVFoundation Audio Synthesis for Early Readers
            </h3>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-[#515154] dark:text-[#a1a1a6]">
            Targeting children aged 6–9 means supporting early readers who may struggle with dense text. I built a dedicated <code className="text-xs bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-purple-600 dark:text-purple-300">AudioManager</code> managing multi-channel audio: ducking soothing background music during voice-acting playback, triggering reassuring sound effects on correct sorting actions, and ensuring volume safety across iPad and iPhone speakers.
          </p>
        </div>
      </div>
    </div>

    {/* 10. Screenshot Gallery Showcase */}
    <div className="mt-14 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
            In-App Visual Showcase
          </h2>
          <p className="text-[14.5px] text-[#6e6e73] dark:text-[#86868b] mt-1">
            Explore the 9 key interactive screens powering Nomi&apos;s educational experience
          </p>
        </div>
        <span className="text-xs text-[#86868b] shrink-0 hidden sm:inline">
          Swipe or use arrows &rarr;
        </span>
      </div>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] p-5 sm:p-7">
        <ProjectGallery items={nomiScreenshots} color="purple" layout="mixed-nomi" />
      </div>
    </div>

    {/* 11. Outro Action Pills */}
    <div className="mt-14 space-y-4">
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Nomi proves that sensitive topics do not have to be intimidating or taboo. By combining world-class developmental frameworks, joyful storytelling, and privacy-preserving native iOS engineering, Nomi gives young children the lifelong confidence to protect their bodies and ensures parents have the tools to protect their children.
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
