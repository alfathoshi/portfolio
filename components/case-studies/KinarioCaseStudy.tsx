"use client";
import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { LiquidGlassPill, LiquidGlassButton } from "../ui/liquid-glass";
import { AppleInlineMedia } from "../ui/apple-inline-media";
import { ProjectGallery } from "../ProjectGallery";
import { ProjectItem, kinarioScreenshots } from "@/data/projectScreenshots";

export const KinarioCaseStudy = ({ project }: { project: ProjectItem }) => (
  <div className="max-w-[760px] mx-auto px-6 pt-20 pb-28">
    {/* 1. Title Row + Shipped Status Pill */}
    <div>
      {/* HStack: App Icon + Title on left, App Store Pill on right */}
      <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] overflow-hidden border border-black/10 dark:border-white/15 shadow-md bg-white dark:bg-[#1a1a1c] shrink-0">
            <Image
              src="/kinario/kinario-app-icon.webp"
              alt="Kinario App Icon"
              fill
              className="object-cover"
            />
          </div>
          <img
            src="/kinario/kinario-app-title.webp"
            alt="Kinario Title"
            className="h-12 sm:h-18 w-auto object-contain block dark:brightness-110"
          />
        </div>

        <LiquidGlassPill className="px-3.5 py-1.5 text-xs font-medium shrink-0">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          <span>App Store</span>
        </LiquidGlassPill>
      </div>

      {/* Subtitle underneath full-width */}
      <p className="text-[14.5px] sm:text-[16px] text-[#6e6e73] dark:text-[#86868b] mt-3 sm:mt-3.5 leading-relaxed">
        Scenario-Based Puzzle Game — Teaching empathetic child emotional regulation through interactive storytelling
      </p>
    </div>

    <div className="mt-10 rounded-[28px] overflow-hidden bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] shadow-sm">
      <img
        src="/kinario/kinario-poster-promotional-16-9.webp"
        alt="kinario-poster"
        className="w-full h-full object-contain pointer-events-none"
      />
    </div>

    {/* 3. Intro Lead Paragraph & Action Pills */}
    <div className="mt-10">
      <p className="text-[14.5px] sm:text-[15px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Developed at{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Apple Developer Academy @ BINUS — Bali
        </span>
        , <span className="font-medium text-[#1d1d1f] dark:text-white">Kinario</span> is a scenario-based puzzle game designed to prepare first-time volunteers, educators, and caregivers to respond empathetically to children experiencing overwhelming emotions. Grounded in neurodevelopmental research from <em>The Whole-Brain Child</em>, players step into the Kinario Foundation to guide two distinct children—Rhodey and Jojo—through everyday emotional hurdles across School, Playground, and Swimming Pool environments.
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
      </div>
    </div>

    {/* 4. Metadata Grid */}
    <div className="my-10 py-7 border-y border-black/[0.08] dark:border-white/[0.1] space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
        <div>
          <span className="text-[#86868b] block mb-1">Product</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            iPadOS &amp; iOS Game
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">My role</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            iOS Engineer &amp; Game Designer
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Timeline</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            Aug 2026 – Sep 2026
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Skills</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px] leading-relaxed block">
            SwiftUI, GameKit, AVFoundation, Drag &amp; Drop (CoreTransferable), Combine
          </span>
        </div>
      </div>

      <div className="text-xs">
        <span className="text-[#86868b] block mb-1">
          Scientific Framework &amp; Platform Support
        </span>
        <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
          Grounded in <em>The Whole-Brain Child</em> by Daniel J. Siegel, M.D. &amp; Tina Payne Bryson, Ph.D. &bull; Apple Vision Pro Compatible
        </span>
      </div>
    </div>

    {/* 5. Problem Section */}
    <div className="space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        The Challenge: First-Time Volunteers Facing Emotional Meltdowns
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        The idea for Kinario was born from our team&apos;s firsthand experience working alongside first-time volunteers in child-focused communities. We noticed a consistent pattern: passionate individuals stepped into mentorship and volunteering roles they cared deeply about, but without the foundational child-psychology knowledge to feel prepared.
      </p>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        When children experienced sudden tantrums, fear of swimming pools, or conflicts over playground equipment, volunteers instinctively responded with authoritarian commands (&ldquo;stop crying&rdquo;, &ldquo;give it back right now&rdquo;) or premature logic. Rather than calming the child, these reactions trigger the primitive &ldquo;downstairs brain&rdquo; (the amygdala&apos;s fight-or-flight response), escalating emotional meltdowns into complete standoffs.
      </p>
    </div>

    {/* 6. Whole-Brain Child Framework */}
    <div className="mt-12 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        The Whole-Brain Child Methodology
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Instead of presenting dry clinical literature, Kinario transforms the proven child-psychology strategies formulated by neuropsychiatrist Dr. Daniel J. Siegel and pediatric specialist Dr. Tina Payne Bryson into interactive game choices:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            1. Connect and Redirect
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            When a child is intensely upset, logic won&apos;t work until their emotional right brain feels heard. Validate their emotions with soothing gestures and active listening before introducing solutions.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            2. Name it to Tame it
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            Help the child narrate what happened and label what they feel. Converting overwhelming visceral emotions into story words recruits the left brain, restoring a sense of safety and control.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            3. Engage, Don&apos;t Enrage
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            In high-stress moments, invite the child to pause, reflect, and choose among alternatives rather than barking orders. Reframe commands into collaborative questions that engage the upstairs executive brain.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            4. Connect through Conflict
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            Peer disagreements are not behavioral failures to be punished, but valuable opportunities for social empathy. Practicing mutual listening, amends, and genuine forgiveness models healthy relationships.
          </p>
        </div>
      </div>
    </div>

    {/* 7. Characters & 3 Chapters */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        The World of Kinario: Rhodey, Jojo &amp; 3 Story Chapters
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Players spend their shift guiding two distinct, relatable children at the Kinario Foundation:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-1">
            Character Profile
          </span>
          <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-white">
            Rhodey
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            Expressive, energetic, and imaginative. He loves drawing but experiences sudden emotional overwhelm when his artwork tears, when his surroundings are too loud, or when he feels misunderstood.
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <span className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider block mb-1">
            Character Profile
          </span>
          <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-white">
            Jojo
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1">
            Cautious, sensitive, and protective of his space. He becomes defensive during peer conflicts, has deep anxieties around swimming pools and high slides, and requires gentle reassurance.
          </p>
        </div>
      </div>

      <div className="mt-4 p-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] space-y-4">
        <div className="rounded-[18px] overflow-hidden border border-black/10 dark:border-white/10 shadow-sm bg-black/5">
          <img
            src="/kinario/kinario-levels.webp"
            alt="Kinario Multi-Chapter Level Map"
            className="w-full h-auto object-contain block"
          />
        </div>
        <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
          Multi-Chapter Progressive Scenarios
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white dark:bg-[#1f1f23] border border-black/[0.05] dark:border-white/[0.05]">
            <span className="font-bold text-[#1d1d1f] dark:text-white block text-[13px]">
              Story 1: School
            </span>
            <span className="text-[#6e6e73] dark:text-[#86868b] mt-1 block">
              Art classroom dynamics, sensory overload, and handling frustration over damaged drawings.
            </span>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-[#1f1f23] border border-black/[0.05] dark:border-white/[0.05]">
            <span className="font-bold text-[#1d1d1f] dark:text-white block text-[13px]">
              Story 2: Playground
            </span>
            <span className="text-[#6e6e73] dark:text-[#86868b] mt-1 block">
              Slide territorialism, physical pushing incidents, and mediating peer apologies with care.
            </span>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-[#1f1f23] border border-black/[0.05] dark:border-white/[0.05]">
            <span className="font-bold text-[#1d1d1f] dark:text-white block text-[13px]">
              Story 3: Swimming Pool
            </span>
            <span className="text-[#6e6e73] dark:text-[#86868b] mt-1 block">
              Water phobia, overcoming fear of heights, and learning to share floaties generously.
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* 8. Gameplay Mechanics & Engineering Highlights */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Key Gameplay Mechanics &amp; Engineering
      </h2>

      {/* Scenario Puzzle Overview Banner */}
      <div className="rounded-[28px] overflow-hidden bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] shadow-sm">
        <img
          src="/kinario/kinario-scenario-based-puzzle-game.webp"
          alt="Kinario Scenario-Based Puzzle Gameplay Overview"
          className="w-full h-auto object-contain block"
        />
      </div>

      {/* 2. Hero Showcase Video Banner */}
      <div className="mt-10 rounded-[28px] overflow-hidden bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] shadow-sm h-[420px] sm:h-[520px] relative">
        <AppleInlineMedia
          src="/kinario.MOV"
          poster="/kinario-poster.webp"
          alt="Kinario Gameplay Showcase"
          autoPlay
          loop
          muted
          className="w-full h-full"
          mediaClassName="max-h-[480px] w-auto drop-shadow-[0_16px_32px_rgba(0,0,0,0.3)]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            Tactile Drag &amp; Drop Frames
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            Leveraging SwiftUI and CoreTransferable, players drag empathetic actions, toys, dialogue, and gestures directly onto interactive scene drop zones. Characters respond with dynamic facial illustrations and voice overs.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            Real-Time Empathy &amp; Attempt Meter
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            A responsive gauge tracks player decisions. Reaching the empathetic outcome on the first try awards 3 stars. Sub-optimal attempts reduce the meter, unlocking the in-game Hint drawer before requiring a cool-off break.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            &ldquo;Save Jojo&rdquo; Arcade Rescue Mini-Game
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            Integrated before the water chapter, players test quick reflexes: aim and throw the lifebuoy within 3 attempts, then rapidly tap to maintain balance on the rope tension bar and pull Jojo safely out of the pool.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            Apple GameKit &amp; In-App Guidebook
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            Integrated GameKit supporting achievements, Game Mode, and Control Center dashboard overlay. Includes an illustrated reference guidebook with bilingual English/Indonesian localization and Dynamic Text scaling.
          </p>
        </div>
      </div>

      {/* 3-Step How to Play Guidebook Cards */}
      <div className="mt-8 space-y-4">
        <div>
          <h3 className="text-[18px] font-bold text-[#1d1d1f] dark:text-white tracking-tight">
            How to Play — Core Interaction Flow
          </h3>
          <p className="text-[13.5px] text-[#6e6e73] dark:text-[#86868b] mt-0.5">
            3-step tactile walkthrough introducing players to empathetic problem-solving
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          {/* Step 1 */}
          <div className="flex flex-col gap-3 p-4 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
            <div className="rounded-[16px] overflow-hidden border border-black/10 dark:border-white/10 shadow-xs bg-black/5 aspect-[2688/1242] relative flex items-center justify-center">
              <img
                src="/kinario/kinario-how-to-play-1.webp"
                alt="Kinario Step 1 - Choose Action"
                className="w-full h-full object-contain block"
              />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                Step 1 &bull; Observe
              </span>
              <h4 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-white mt-0.5">
                Read the Situation
              </h4>
              <p className="text-[12px] text-[#6e6e73] dark:text-[#86868b] mt-1 leading-relaxed">
                Observe the child&apos;s distress and emotional cues in the room before making any moves.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col gap-3 p-4 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
            <div className="rounded-[16px] overflow-hidden border border-black/10 dark:border-white/10 shadow-xs bg-black/5 aspect-[2688/1242] relative flex items-center justify-center">
              <img
                src="/kinario/kinario-how-to-play-2.webp"
                alt="Kinario Step 2 - Drag & Drop Response"
                className="w-full h-full object-contain block"
              />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                Step 2 &bull; Respond
              </span>
              <h4 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-white mt-0.5">
                Drag &amp; Drop Tokens
              </h4>
              <p className="text-[12px] text-[#6e6e73] dark:text-[#86868b] mt-1 leading-relaxed">
                Drag empathetic actions, calming toys, or listening phrases into the active target zones.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col gap-3 p-4 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
            <div className="rounded-[16px] overflow-hidden border border-black/10 dark:border-white/10 shadow-xs bg-black/5 aspect-[2688/1242] relative flex items-center justify-center">
              <img
                src="/kinario/kinario-how-to-play-3.webp"
                alt="Kinario Step 3 - Reflect & Resolve"
                className="w-full h-full object-contain block"
              />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                Step 3 &bull; Resolve
              </span>
              <h4 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-white mt-0.5">
                Reflect &amp; Star Rating
              </h4>
              <p className="text-[12px] text-[#6e6e73] dark:text-[#86868b] mt-1 leading-relaxed">
                Watch the child de-escalate and review actionable Whole-Brain Child parenting tips.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* 9. Visual Showcase: All 10 Uploaded Screenshots */}
    <div className="mt-14 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
            Interface &amp; Gameplay Gallery
          </h2>
          <p className="text-[14.5px] text-[#6e6e73] dark:text-[#86868b] mt-1">
            Explore all 10 in-game screens demonstrating Kinario&apos;s story puzzles, rescue mini-game, guidebook, and result evaluation.
          </p>
        </div>
        <span className="text-xs text-[#86868b] shrink-0 hidden sm:inline">
          Swipe or use arrows &rarr;
        </span>
      </div>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] p-5 sm:p-7">
        <ProjectGallery items={kinarioScreenshots} color="emerald" layout="landscape" />
      </div>
    </div>

    {/* 10. Outro Action Pills */}
    <div className="mt-14 space-y-4">
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Kinario proves that serious social-emotional education can be delivered as an engaging, tactile mobile game. By placing users in the shoes of a compassionate volunteer, players develop real-world empathy instincts that translate outside the screen.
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
