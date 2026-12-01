"use client";
import React from "react";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck, Globe, Smartphone, Navigation } from "lucide-react";
import { LiquidGlassPill, LiquidGlassButton } from "../ui/liquid-glass";
import { ProjectGallery } from "../ProjectGallery";
import { ProjectItem, omaweScreenshots } from "@/data/projectScreenshots";

export const OmaweCaseStudy = ({ project }: { project: ProjectItem }) => (
  <div className="max-w-[760px] mx-auto px-6 pt-20 pb-28">
    {/* 1. Title Row + Shipped Status Pill */}
    <div>
      {/* HStack: App Icon + Title on left, App Store Pill on right */}
      <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] overflow-hidden border border-black/10 dark:border-white/15 shadow-md bg-white dark:bg-[#1a1a1c] shrink-0">
            <Image
              src="/AppIcon/omawe.webp"
              alt="Omawe App Icon"
              fill
              className="object-cover"
            />
          </div>
          <h1 className="text-4xl sm:text-[50px] font-bold tracking-[-0.035em] text-[#1d1d1f] dark:text-white leading-[1.08]">
            Omawe
          </h1>
        </div>

        <LiquidGlassPill className="px-3.5 py-1.5 text-xs font-medium shrink-0">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          <span>App Store</span>
        </LiquidGlassPill>
      </div>

      {/* Subtitle underneath full-width */}
      <p className="text-[14.5px] sm:text-[16px] text-[#6e6e73] dark:text-[#86868b] mt-3 sm:mt-3.5 leading-relaxed">
        Live Group Trip Awareness — Real-time progress, glanceable Lock Screen awareness, and collective travel memories
      </p>
    </div>

    {/* 2. Hero Showcase Banner */}
    <div className="mt-10 rounded-[28px] overflow-hidden bg-gradient-to-b from-[#0a0a0c] via-[#052d26]/40 to-[#08564d]/30 border border-emerald-500/20 shadow-md p-6 sm:p-10 flex items-center justify-center">
      <div className="max-w-[280px] sm:max-w-[320px] w-full">
        <img
          src="/omawe_8.webp"
          alt="Omawe Live Navigation & Convergence Interface"
          className="w-full h-auto object-contain rounded-[24px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
        />
      </div>
    </div>

    {/* 3. Intro Lead Paragraph & Action Pills */}
    <div className="mt-10">
      <p className="text-[14.5px] sm:text-[15px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        I co-founded, designed the distributed system architecture, and led both the Go backend and core iOS engineering for{" "}
        <span className="font-medium text-[#1d1d1f] dark:text-white">
          Omawe
        </span>{" "}
        — an award-winning native iOS application built at the Apple Developer Academy Bali that transforms group travel coordination. Instead of drivers frantically texting &ldquo;Where are you?&rdquo; or relying on the universal &ldquo;I&apos;m 5 minutes away&rdquo; fallacy, Omawe delivers ambient, glanceable Lock Screen awareness in under two seconds via ActivityKit and a high-throughput Go and PostGIS cloud engine.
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
        <a
          href="https://omaweapp.my.id/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <LiquidGlassButton className="px-4 py-2 text-xs">
            <Globe className="w-3.5 h-3.5" />
            <span>Visit Website</span>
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
            iOS App
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">My role</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            iOS Engineer &amp; Backend Architect
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Timeline</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
            Jul 2026 - Aug 2026
          </span>
        </div>
        <div>
          <span className="text-[#86868b] block mb-1">Skills</span>
          <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px] leading-relaxed block">
            SwiftUI, ActivityKit, CoreLocation, MapKit, Go (Gin), PostgreSQL 17 + PostGIS, Redis 8
          </span>
        </div>
      </div>

      <div className="text-xs">
        <span className="text-[#86868b] block mb-1">
          Architecture &amp; Context
        </span>
        <span className="font-medium text-[#1d1d1f] dark:text-white text-[13px]">
          Apple Developer Academy @ BINUS — Bali &bull; Clean Architecture Go REST API + PostGIS spatial indexing + ActivityKit Dynamic Island road progress + Douglas-Peucker route compression + Offline SwiftData sync
        </span>
      </div>
    </div>

    {/* 5. Problem Section */}
    <div className="space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Problem: The &lsquo;Where Are You?&rsquo; Chaos &amp; The &lsquo;5 Minutes Away&rsquo; Lie
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Coordinating a group road trip, weekend getaway, or convoy meetup with more than two people is traditionally a high-friction, stressful experience. Drivers constantly toggle back and forth between navigation apps and group chat threads, texting &ldquo;Where are you?&rdquo;, &ldquo;Did you get caught by the red light?&rdquo;, or &ldquo;Have you actually left yet?&rdquo;
      </p>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Meanwhile, participants notoriously self-report inaccurate estimates—the universal &ldquo;I&apos;m 5 minutes away&rdquo; lie—when in reality they haven&apos;t even walked out of their front door. The cost compounds as group size increases: continuous driver distraction, dangerous phone handling in traffic, fragmented arrival schedules, and anxious organizers left stranded at the meetup destination wondering whether to order food, wait, or leave.
      </p>

      {/* Problem Illustration Showcase Banner */}

      <div className="mt-6 rounded-[28px] overflow-hidden bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] shadow-sm p-4 sm:p-6 flex items-center justify-center">
        <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">

          <img
            src="/omawe-ss-1-end-the-endless-where-are-you.webp"
            alt="End the endless Where are you? illustration"
            className="w-full h-auto object-contain rounded-[22px] drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_16px_32px_rgba(0,0,0,0.5)]"
          />
        </div>
      </div>
    </div>

    {/* 6. Research & Field Insights */}
    <div className="mt-12 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Field Research &amp; Insights
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Conducting real-world convoy testing across Bali&apos;s congested roads and winding mountain routes (Denpasar, Sanur, Ubud, and Kintamani) revealed three fundamental architectural principles that existing consumer apps completely overlook:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
            <Smartphone className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Glanceable &lt; 2s, Never App-Bound
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Drivers cannot unlock their phone and decode multiple map pins while driving. Status must be absorbed at a glance directly from the Lock Screen and Dynamic Island.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
            <Navigation className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Journey Progress &gt; Distance
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Knowing a friend is &ldquo;10 km away&rdquo; is deceptive if their total trip was 60 km (83% done), while someone &ldquo;5 km away&rdquo; just left (0% done). Progress requires a normalized route baseline.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[#1d1d1f] dark:text-white">
            Strict Time-Boxed Consent
          </h3>
          <p className="text-[12.5px] leading-[1.65] text-[#6e6e73] dark:text-[#86868b] mt-2">
            Users reject invasive 24/7 friend tracking (Life360 stigma). Location sharing must be strictly time-boxed to the active trip duration, with automated teardown on arrival.
          </p>
        </div>
      </div>

      {/* Pull Quote Card */}
      <div className="mt-8 p-6 rounded-[24px] bg-gradient-to-br from-emerald-500/[0.08] to-teal-500/[0.03] border border-emerald-500/20">
        <p className="text-[15px] sm:text-[16px] italic leading-[1.7] text-[#1d1d1f] dark:text-[#e5e5e7]">
          &ldquo;Group road trips should feel like an exciting adventure with close friends, not an administrative ordeal of constantly polling and texting everyone&apos;s whereabouts.&rdquo;
        </p>
      </div>
    </div>

    {/* 7. The Solution: Live Activities & Seamless Convergence */}
    <div className="mt-12 space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        The Solution: Glanceable Convergence
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Omawe replaces chaotic texting with ambient, glanceable computing. By integrating Apple&apos;s ActivityKit into a streamlined convoy interface, every traveler stays synchronized effortlessly:
      </p>
      <ul className="space-y-3 pt-2 text-[14px] text-[#515154] dark:text-[#a1a1a6]">
        <li className="flex items-start gap-2.5">
          <span className="text-emerald-500 font-bold shrink-0 mt-0.5">&bull;</span>
          <span>
            <strong className="text-[#1d1d1f] dark:text-white">Lock Screen &amp; Dynamic Island Live Activity:</strong> A real-time horizontal convergence line displays individualized member avatar pins advancing toward the checkered destination flag. Drivers check progress at a glance without unlocking.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="text-emerald-500 font-bold shrink-0 mt-0.5">&bull;</span>
          <span>
            <strong className="text-[#1d1d1f] dark:text-white">One-Tap Delay &amp; Hazard Reporting:</strong> Drivers can broadcast one-tap status updates (&ldquo;Gonna be late&rdquo;, &ldquo;Stuck in traffic&rdquo;, &ldquo;Need help&rdquo;) with zero typing, instantly alerting all convoy members via ambient banners.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="text-emerald-500 font-bold shrink-0 mt-0.5">&bull;</span>
          <span>
            <strong className="text-[#1d1d1f] dark:text-white">Wax-Sealed Digital Invitations:</strong> Organizers generate elegant invitation cards with 6-character short codes and Universal Links. Friends join in seconds without mandatory account registration hurdles.
          </span>
        </li>
      </ul>

      {/* 2-Column Showcase: Trip Invitation & Crew Management */}
      <div className="mt-6 rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.05] dark:border-white/[0.07] p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
              <img
                src="/omawe-ss-3-trip-invitation.webp"
                alt="Gather Your Crew - Trip Invitation"
                className="w-full h-auto block"
              />
            </div>
            <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
              Gather Your Crew &bull; Tap-to-Invite
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
              <img
                src="/omawe-ss-7-track-crew-seamless.webp"
                alt="Manage Your Crew - Seamless Roster"
                className="w-full h-auto block"
              />
            </div>
            <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
              Track Crew Seamlessly in One Place
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* 8. Technical Architecture & Engineering Deep-Dive */}
    <div className="mt-14 space-y-5">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Technical Architecture &amp; Engineering
      </h2>
      <p className="text-[14.5px] text-[#6e6e73] dark:text-[#86868b]">
        Engineered from first principles with a high-concurrency Go REST API, PostGIS spatial indexing, and resilient iOS client architecture.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            Go 1.24 &amp; PostGIS Backend
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            Clean Architecture REST API built with Gin, pgx/v5 connection pool, and sqlc for 100% type-safe queries. Uses PostgreSQL 17 with PostGIS extensions for spatial coordinates, radius computation, and geofencing.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            Redis 8 Ephemeral Caching
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            Ingests and caches latest participant coordinates with sub-millisecond read latency. Offloads high-frequency polling traffic from PostgreSQL, ensuring instant multi-device synchronization across active convoys.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            ActivityKit Progress Smoothing
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            Engineered mathematical normalization: immutable road-distance baselines (1 - remaining_road / baseline_road) with directional hysteresis, preventing erratic jumping when toggling between MapKit and straight-line fallbacks.
          </p>
        </div>

        <div className="p-5 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-white">
            Douglas-Peucker &amp; SwiftData Offline Sync
          </h3>
          <p className="text-[13.5px] leading-[1.65] text-[#515154] dark:text-[#a1a1a6] mt-1.5">
            CoreLocation batches GPS fixes locally via SwiftData during cellular blindspots. On trip completion, raw GPS points are simplified into compact polylines using the Douglas-Peucker algorithm, reducing database payload by 90%.
          </p>
        </div>
      </div>

      {/* Deep Dive 1: Glanceable ActivityKit Lock Screen & Dynamic Island */}
      <div className="mt-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <Smartphone className="w-4 h-4 text-[#1d1d1f] dark:text-white shrink-0" />
          <h3 className="text-base sm:text-[17px] font-bold text-[#1d1d1f] dark:text-white">
            Live Activity: Glance &amp; Go Without Unlocking
          </h3>
        </div>
        <p className="text-[14px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
          Powered by ActivityKit and WidgetKit, Omawe renders real-time convoy convergence onto the Lock Screen and Dynamic Island. Drivers absorb individual member ETAs and distance markers in under two seconds, while custom fluid sliding bars allow instant status updates.
        </p>

        <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.05] dark:border-white/[0.07] p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src="/omawe-ss-4-live-activity-lockscreen.webp"
                  alt="Lock Screen Live Activity"
                  className="w-full h-auto block"
                />
              </div>
              <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
                Lock Screen &bull; Glance &amp; Go Status
              </span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src="/omawe-ss-5-live-activity-dynamic-island.webp"
                  alt="Dynamic Island & Fluid Control Bar"
                  className="w-full h-auto block"
                />
              </div>
              <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
                Dynamic Island &amp; Fluid Delay Control
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Dive 2: Real-Time MapKit Group Radar */}
      <div className="mt-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <Navigation className="w-4 h-4 text-[#1d1d1f] dark:text-white shrink-0" />
          <h3 className="text-base sm:text-[17px] font-bold text-[#1d1d1f] dark:text-white">
            Real-Time MapKit Radar &amp; Convergence View
          </h3>
        </div>
        <p className="text-[14px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
          When drivers require the complete tactical overview, Omawe opens a high-refresh MapKit canvas rendering real-time member coordinates, customized member pins, and convergence paths heading to the shared destination.
        </p>

        <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.05] dark:border-white/[0.07] p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src="/omawe-ss-2-spot-everyone-realtime.webp"
                  alt="Spot Everyone Realtime"
                  className="w-full h-auto block"
                />
              </div>
              <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
                Spot Everyone on a Real-Time Map
              </span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-[230px] sm:w-[260px] rounded-[22px] overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src="/omawe-ss-6-map-view.webp"
                  alt="Tactical Map View with Participant ETA"
                  className="w-full h-auto block"
                />
              </div>
              <span className="text-xs font-semibold text-[#1d1d1f] dark:text-white">
                Tactical Convergence &amp; Delay Status
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* 9. Post-Trip Celebration: Strava-Style Replay & Social Share */}
    <div className="mt-14 space-y-4">
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
        Post-Trip Celebration: Social Share
      </h2>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        When an organizer ends a trip, Omawe locks and aggregates all participant data into a permanent 2x2 performance dashboard: total group distance, transit duration, convoy top speed, and personal route polylines.
      </p>
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        To turn every completed journey into a shared memory, travelers can generate and share exportable assets: a high-resolution 9:16 Instagram Story image card with route contours and stats tiles, or render an animated video replay using AVAssetWriter—bringing Strava-level athletic satisfaction to casual social road trips.
      </p>

      {/* 9:16 Story Card Feature Mockup */}
      <div className="mt-6 rounded-[28px] bg-gradient-to-b from-[#0a0a0c] via-[#052d26]/40 to-[#08564d]/30 shadow-md p-6 sm:p-8 flex flex-col items-center justify-center gap-3">
        <div className="max-w-[240px] sm:max-w-[280px] w-full rounded-[20px] overflow-hidden">
          <img
            src="/omawe-share.webp"
            alt="Omawe 9:16 Story Card Export"
            className="w-full h-auto object-contain block"
          />
        </div>
        <span className="text-xs font-medium text-black-400 mt-2">
          Exportable 9:16 Instagram Story Card &bull; Trip Stats &amp; Route Contours
        </span>
      </div>
    </div>

    {/* 10. Visual Showcase: All 10 Uploaded Screenshots */}
    <div className="mt-14 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white">
            Interface &amp; Experience Gallery
          </h2>
          <p className="text-[14.5px] text-[#6e6e73] dark:text-[#86868b] mt-1">
            Explore all 10 screens illustrating Omawe&apos;s invitation flow, live radar, convergence bar, delay reporting, and post-trip stats.
          </p>
        </div>
        <span className="text-xs text-[#86868b] shrink-0 hidden sm:inline">
          Swipe or use arrows &rarr;
        </span>
      </div>

      <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#161618] border border-black/[0.06] dark:border-white/[0.08] p-5 sm:p-7">
        <ProjectGallery items={omaweScreenshots} color="emerald" layout="portrait" />
      </div>
    </div>

    {/* 11. Outro Action Pills */}
    <div className="mt-14 space-y-4">
      <p className="text-[14.5px] leading-[1.75] text-[#515154] dark:text-[#a1a1a6]">
        Omawe proves that glanceable ambient computing can conquer real-world coordination anxiety without demanding continuous user attention. By aligning Apple&apos;s ActivityKit design language with high-throughput Go micro-architecture, Omawe keeps groups together so they can focus on enjoying the road ahead.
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
