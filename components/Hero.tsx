"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "next-themes";
import {
  Mail,
  Check,
  Sun,
  Moon,
  MessageSquare,
  Home,
  User,
  Folder,
  Briefcase,
} from "lucide-react";
import {
  LiquidGlassCard,
  LiquidGlassPill,
  LiquidGlassButton,
} from "./ui/liquid-glass";
import {
  projects,
  socialMedia,
  experiences,
  ExperienceItem,
} from "@/data";
import { ContactDrawer } from "./ContactDrawer";
import { ExperienceModal } from "./ExperienceModal";
import { AppBentoCard } from "./bento/AppBentoCard";
import { ExperienceBentoCard } from "./bento/ExperienceBentoCard";
import { AboutModal } from "./modals/AboutModal";
import { ProjectModal } from "./modals/ProjectModal";

type NavSectionId = "home" | "about" | "projects" | "experience" | "contact";

const navSections: {
  id: NavSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: Folder },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
];

const Hero = () => {
  // Filter the 7 iOS apps in order: Your Space, fraqments, Kinario, Omawe, Nomi, BlooBook, Newblie
  const appOrder = [
    "Your Space",
    "fraqments",
    "Kinario",
    "Omawe",
    "Nomi",
    "BlooBook",
    "Newblie",
  ];
  const iosApps = appOrder
    .map((title) => projects.find((p) => p.title === title))
    .filter((p): p is (typeof projects)[0] => Boolean(p));

  const yourSpaceApp =
    iosApps.find((p) => p.title === "Your Space") || iosApps[0];
  const fraqmentsApp =
    iosApps.find((p) => p.title === "fraqments") || iosApps[1];
  const kinarioApp = iosApps.find((p) => p.title === "Kinario") || iosApps[2];
  const omaweApp = iosApps.find((p) => p.title === "Omawe") || iosApps[3];
  const nomiApp = iosApps.find((p) => p.title === "Nomi") || iosApps[4];
  const bloobookApp = iosApps.find((p) => p.title === "BlooBook") || iosApps[5];
  const newblieApp = iosApps.find((p) => p.title === "Newblie") || iosApps[6];

  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const projectSheetRef = useRef<HTMLDivElement>(null);

  // Specific experience objects
  const adaExp = experiences.find((e) => e.id === "ada-bali") || experiences[0];
  const telkomselExp = experiences.find((e) => e.id === "telkomsel") || experiences[1];
  const motionExp = experiences.find((e) => e.id === "motion-lab") || experiences[2];
  const gdgocExp = experiences.find((e) => e.id === "gdgoc") || experiences[3];

  // Copy email, About sheet & Contact drawer state
  const [copied, setCopied] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>("home");
  const isManualScrollingRef = useRef(false);
  const manualScrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  // Theme & Live Clock state
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isAboutOpen && !selectedProject && !selectedExperience) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsAboutOpen(false);
        setSelectedProject(null);
        setSelectedExperience(null);
      } else if (e.key === "ArrowLeft") {
        if (selectedProject) navigateProject(-1);
        else if (selectedExperience) navigateExperience(-1);
      } else if (e.key === "ArrowRight") {
        if (selectedProject) navigateProject(1);
        else if (selectedExperience) navigateExperience(1);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAboutOpen, selectedProject, selectedExperience]);

  // Track scroll position to highlight active tab in the floating navbar
  useEffect(() => {
    const handleScroll = () => {
      if (isManualScrollingRef.current) return;

      const isDesktop = window.innerWidth >= 1024;
      const prefix = isDesktop ? "desktop-" : "mobile-";
      const scrollY = window.scrollY;

      if (scrollY < 180) {
        setActiveSection("home");
        return;
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection("contact");
        return;
      }

      const ids: NavSectionId[] = [
        "contact",
        "experience",
        "projects",
        "about",
        "home",
      ];
      for (const id of ids) {
        const el = document.getElementById(`${prefix}${id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: NavSectionId) => {
    isManualScrollingRef.current = true;
    if (manualScrollTimeoutRef.current) {
      clearTimeout(manualScrollTimeoutRef.current);
    }
    setActiveSection(id);

    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const isDesktop = window.innerWidth >= 1024;
      const prefix = isDesktop ? "desktop-" : "mobile-";
      const el = document.getElementById(`${prefix}${id}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }

    manualScrollTimeoutRef.current = setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 750);
  };

  const currentTheme = mounted ? resolvedTheme || theme : "dark";

  // Two-stage expanding wave theme transition state
  const bentoCardRef = useRef<HTMLDivElement>(null);
  const isThemeTransitioningRef = useRef(false);
  const [bentoSpread, setBentoSpread] = useState<{
    active: boolean;
    targetTheme: string;
    localX: number;
    localY: number;
  } | null>(null);
  const [pageSpread, setPageSpread] = useState<{
    active: boolean;
    targetTheme: string;
    x: number;
    y: number;
    radius: number;
  } | null>(null);

  const toggleThemeWithTransition = (
    e?: React.MouseEvent,
    source: "bento" | "generic" = "bento"
  ) => {
    if (isThemeTransitioningRef.current) return;
    isThemeTransitioningRef.current = true;

    const targetTheme = currentTheme === "dark" ? "light" : "dark";

    // Coordinates of click origin
    let clickX = window.innerWidth / 2;
    let clickY = window.innerHeight / 2;
    if (e && e.currentTarget) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      clickX = rect.left + rect.width / 2;
      clickY = rect.top + rect.height / 2;
    }

    const maxRadius =
      Math.hypot(
        Math.max(clickX, window.innerWidth - clickX),
        Math.max(clickY, window.innerHeight - clickY)
      ) + 80;

    if (source === "bento") {
      // Calculate origin relative to the Bento switch card
      const bentoRect = bentoCardRef.current?.getBoundingClientRect();
      const localX = bentoRect ? clickX - bentoRect.left : 90;
      const localY = bentoRect ? clickY - bentoRect.top : 90;

      // STAGE 1: Spread inside the Bento switch card first
      setBentoSpread({
        active: true,
        targetTheme,
        localX,
        localY,
      });

      // STAGE 2: Hold (~180ms), then STAGE 3: Spread to the entire page
      setTimeout(() => {
        setPageSpread({
          active: true,
          targetTheme,
          x: clickX,
          y: clickY,
          radius: maxRadius,
        });

        // Switch theme shortly after full-page wave starts expanding
        setTimeout(() => {
          setTheme(targetTheme);
        }, 70);

        // Cleanup after wave finishes
        setTimeout(() => {
          setBentoSpread(null);
          setPageSpread(null);
          isThemeTransitioningRef.current = false;
        }, 750);
      }, 480); // 300ms bento expansion + 180ms hold
    } else {
      // Direct full-page spread for generic buttons (mobile/modals)
      setPageSpread({
        active: true,
        targetTheme,
        x: clickX,
        y: clickY,
        radius: maxRadius,
      });

      setTimeout(() => {
        setTheme(targetTheme);
      }, 70);

      setTimeout(() => {
        setPageSpread(null);
        isThemeTransitioningRef.current = false;
      }, 750);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("alfathbintangmuhammad@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Compute Bali (WITA / UTC+8) time for analog & digital clock
  const getBaliTime = () => {
    if (!now) {
      return {
        digital: "00:00:00",
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const bali = new Date(utcMs + 8 * 3600000);
    const hours = bali.getHours();
    const minutes = bali.getMinutes();
    const seconds = bali.getSeconds();
    const pad = (n: number) => String(n).padStart(2, "0");
    return {
      digital: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
      hours,
      minutes,
      seconds,
    };
  };

  const { digital, hours, minutes, seconds } = getBaliTime();
  const hourAngle = ((hours % 12) + minutes / 60) * 30;
  const minuteAngle = (minutes + seconds / 60) * 6;
  const secondAngle = seconds * 6;

  // Modal helpers
  const openModal = (project: (typeof projects)[0]) => {
    setActiveScreenIndex(0);
    setSelectedProject(project);
  };

  const navigateProject = (dir: -1 | 1) => {
    if (!selectedProject) return;
    const currentIndex = iosApps.findIndex(
      (p) => p.title === selectedProject.title
    );
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + dir + iosApps.length) % iosApps.length;
    setActiveScreenIndex(0);
    setSelectedProject(iosApps[nextIndex]);
    if (projectSheetRef.current) {
      projectSheetRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleModalScroll = () => {
    if (modalScrollRef.current) {
      const { scrollLeft, clientWidth } = modalScrollRef.current;
      if (clientWidth > 0) {
        setActiveScreenIndex(Math.round(scrollLeft / clientWidth));
      }
    }
  };

  const scrollModalBy = (dir: -1 | 1) => {
    if (modalScrollRef.current) {
      const { scrollLeft, clientWidth } = modalScrollRef.current;
      modalScrollRef.current.scrollTo({
        left: scrollLeft + dir * clientWidth,
        behavior: "smooth",
      });
    }
  };

  const openExperienceModal = (exp: ExperienceItem) => {
    setSelectedExperience(exp);
  };

  const navigateExperience = (dir: -1 | 1) => {
    if (!selectedExperience) return;
    const currentIndex = experiences.findIndex(
      (e) => e.id === selectedExperience.id
    );
    if (currentIndex === -1) return;
    const nextIndex =
      (currentIndex + dir + experiences.length) % experiences.length;
    setSelectedExperience(experiences[nextIndex]);
  };

  // Reusable Time in Bali Card
  const renderTimeInBaliCard = () => (
    <LiquidGlassCard className="p-4 sm:p-5 h-[240px] flex items-center justify-between gap-4">
      <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-full bg-black/[0.04] dark:bg-[#1a1a1c] border border-black/[0.08] dark:border-white/[0.1] flex items-center justify-center shadow-inner z-20">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = i * 30;
            return (
              <line
                key={i}
                x1="50"
                y1="8"
                x2="50"
                y2={i % 3 === 0 ? "15" : "12"}
                stroke="currentColor"
                strokeWidth={i % 3 === 0 ? "2" : "1"}
                className="text-black/30 dark:text-white/30"
                transform={`rotate(${angle} 50 50)`}
              />
            );
          })}
          <text
            x="50"
            y="24"
            textAnchor="middle"
            className="fill-[#1d1d1f] dark:fill-white text-[8px] font-semibold"
          >
            12
          </text>
          <text
            x="79"
            y="53"
            textAnchor="middle"
            className="fill-[#1d1d1f] dark:fill-white text-[8px] font-semibold"
          >
            3
          </text>
          <text
            x="50"
            y="82"
            textAnchor="middle"
            className="fill-[#1d1d1f] dark:fill-white text-[8px] font-semibold"
          >
            6
          </text>
          <text
            x="21"
            y="53"
            textAnchor="middle"
            className="fill-[#1d1d1f] dark:fill-white text-[8px] font-semibold"
          >
            9
          </text>

          {/* Hour Hand */}
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="28"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="text-[#1d1d1f] dark:text-white"
            transform={`rotate(${hourAngle} 50 50)`}
          />
          {/* Minute Hand */}
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-[#1d1d1f] dark:text-white"
            transform={`rotate(${minuteAngle} 50 50)`}
          />
          {/* Red Second Hand */}
          <line
            x1="50"
            y1="56"
            x2="50"
            y2="14"
            stroke="#ef4444"
            strokeWidth="1.2"
            strokeLinecap="round"
            transform={`rotate(${secondAngle} 50 50)`}
          />
          <circle
            cx="50"
            cy="50"
            r="2.5"
            className="fill-[#1d1d1f] dark:fill-white"
          />
        </svg>
      </div>

      <div className="text-right flex flex-col justify-between h-full py-2 z-20">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6e6e73] dark:text-[#86868b]">
            TIME ZONE • WITA (UTC+8)
          </p>
          <p className="text-base font-semibold text-[#1d1d1f] dark:text-white mt-1">
            Time in Bali
          </p>
        </div>
        <p className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-[#1d1d1f] dark:text-white">
          {digital}
        </p>
      </div>
    </LiquidGlassCard>
  );

  // Reusable Socials & GitHub Card
  const renderSocialsCard = () => (
    <LiquidGlassCard
      interactive
      className="p-4 sm:p-5 h-[180px] flex items-center justify-between gap-4"
    >
      <div className="min-w-0 z-20">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-400 px-2.5 py-0.5 text-[11px] font-medium">
          Connect
        </span>
        <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-white mt-2">
          Socials
        </h3>
        <p className="text-xs text-[#6e6e73] dark:text-[#86868b] mt-0.5">
          Explore repositories &amp; updates
        </p>
      </div>
      <div className="flex items-center gap-2.5 shrink-0 z-20">
        {socialMedia.map((profile) => (
          <a
            key={profile.id}
            href={profile.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Social profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/[0.05] hover:bg-black/[0.1] dark:bg-white/[0.08] dark:hover:bg-white/[0.16] border border-black/[0.08] dark:border-white/[0.16] transition hover:scale-105"
          >
            <div
              className="w-4 h-4 bg-[#1d1d1f] dark:bg-white"
              style={{
                WebkitMaskImage: `url(${profile.img})`,
                maskImage: `url(${profile.img})`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
            />
          </a>
        ))}
      </div>
    </LiquidGlassCard>
  );

  // Reusable Collaborate / Contact Card
  const renderContactCard = () => (
    <LiquidGlassCard
      interactive
      className="p-4 sm:p-5 h-[180px] flex items-center justify-between gap-4"
    >
      <div className="min-w-0 z-20">
        {/* <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-2.5 py-0.5 text-[11px] font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Open for Mobile Developer roles
        </span> */}
        <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-white mt-2">
          Start a project together
        </h3>
        <p className="text-xs text-[#6e6e73] dark:text-[#86868b] mt-0.5">
          Mobile Developer • Product Designer • UX Designer
        </p>
      </div>
      <LiquidGlassButton
        onClick={() => setIsDrawerOpen(true)}
        className="px-4 py-2 text-xs shrink-0 z-20"
      >
        <span>Message</span>
      </LiquidGlassButton>
    </LiquidGlassCard>
  );

  return (
    <section className="w-full pb-24 lg:pb-0">
      {/* ========================================================================
          1. RESPONSIVE NARROW VIEWPORT (< lg) — Full-screen Hero + Grouped Sections
         ======================================================================== */}
      <div className="relative z-10 flex flex-col gap-10 lg:hidden">
        {/* SECTION 1: HOME — Full 100dvh Viewport Hero (No next section peeking) */}
        <div
          id="mobile-home"
          className="min-h-[calc(100dvh-24px)] flex flex-col justify-between px-2 pt-3 pb-20"
        >
          {/* Top Bar: Circular Logo on Left + Liquid Glass Theme Switch on Right */}
          <div className="flex items-center justify-between w-full">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-black/10 dark:border-white/15 shadow-xs bg-white dark:bg-[#1a1a1c]">
              <Image
                src="/logo.webp"
                alt="Bintang Logo"
                fill
                className="object-cover"
              />
            </div>

            {/* Standalone Liquid Glass Theme Switch (Dousan Miao Reference Style) */}
            <button
              onClick={(e) => toggleThemeWithTransition(e, "generic")}
              aria-label="Toggle color mode"
              className="relative flex items-center justify-between w-[88px] h-12 p-1.5 rounded-full bg-white/80 dark:bg-[#18181b]/90 backdrop-blur-2xl border border-black/[0.1] dark:border-white/[0.22] shadow-[0_6px_20px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.25)] cursor-pointer transition-colors"
            >
              <span className="flex w-9 h-9 items-center justify-center text-[#6e6e73] dark:text-neutral-500 z-10">
                <Sun className="w-4 h-4" />
              </span>
              <span className="flex w-9 h-9 items-center justify-center text-[#6e6e73] dark:text-neutral-500 z-10">
                <Moon className="w-4 h-4" />
              </span>
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className={`absolute top-1.5 bottom-1.5 w-9 rounded-full bg-white dark:bg-white shadow-[0_2px_8px_rgba(0,0,0,0.15)] flex items-center justify-center ${currentTheme === "dark" ? "right-1.5" : "left-1.5"
                  }`}
              >
                {currentTheme === "dark" ? (
                  <Moon className="w-4 h-4 text-[#1d1d1f]" />
                ) : (
                  <Sun className="w-4 h-4 text-[#1d1d1f]" />
                )}
              </motion.div>
            </button>
          </div>

          {/* Center Hero Headline & CTAs */}
          <div className="my-auto py-8">
            <h1 className="text-[38px] sm:text-5xl font-bold tracking-[-0.035em] text-[#1d1d1f] dark:text-white leading-[1.08]">
              Hi, I&apos;m Bintang.
              <br />
              An iOS Developer building thoughtful experiences.
            </h1>

            <div className="flex flex-wrap items-center gap-2.5 mt-6 text-sm text-[#6e6e73] dark:text-[#86868b]">
              <span>Currently at</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-white text-[#1d1d1f] px-3.5 py-1.5 text-xs font-semibold shadow-xs border border-black/10">
                <span></span>
                <span>Apple Developer Academy Bali</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 mt-7">
              <LiquidGlassButton
                onClick={handleCopyEmail}
                className="px-6 py-3.5 text-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Copied email</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4" />
                    <span>Copy email</span>
                  </>
                )}
              </LiquidGlassButton>

              <LiquidGlassButton
                onClick={() => setIsDrawerOpen(true)}
                className="px-6 py-3.5 text-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Let&apos;s talk</span>
              </LiquidGlassButton>
            </div>
          </div>

          {/* Bottom spacer to balance vertical centering */}
          <div className="h-4" />
        </div>

        {/* SECTION 2: ABOUT ME / PROFILE (Directly displayed on mobile) */}
        <div id="mobile-about" className="flex flex-col gap-3.5 scroll-mt-6">
          <div className="px-1 mb-0.5">
            <h2 className="text-xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">
              About
            </h2>
          </div>

          <LiquidGlassCard className="p-6 sm:p-8 flex flex-col items-start">
            <div className="relative w-20 h-20 rounded-full overflow-hidden border border-black/10 dark:border-white/15 shadow-sm mb-6">
              <Image
                src="/portrait2.webp"
                alt="Muhammad Bintang Al-Fath"
                fill
                className="object-cover"
              />
            </div>

            <h3 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#1d1d1f] dark:text-white leading-[1.2]">
              Bintang Al-Fath is an iOS Developer crafting thoughtful,
              human-centered mobile experiences.
            </h3>

            <div className="mt-5 space-y-4 text-[13.5px] sm:text-sm leading-relaxed text-[#515154] dark:text-[#a1a1a6]">
              <p>
                Based in Bali, Bintang is an iOS Developer
                currently at{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  Apple Developer Academy @ BINUS — Bali
                </span>{" "}
                and a Software Engineering student at Telkom University. He
                excels at turning everyday human problems into intuitive,
                tactile native iOS applications that feel thoughtful to use.
              </p>
              <p>
                He has designed and shipped multiple apps to the App Store and
                TestFlight—including{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  Your Space
                </span>{" "}
                (a 100% on-device AI constellation journal powered by Apple
                Intelligence &amp; Metal shaders),{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  fraqments
                </span>{" "}
                (an interactive 3D spatial moments journal with Dynamic Island
                &amp; Live Activities),{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  Kinario
                </span>
                ,{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  Omawe
                </span>{" "}
                (a real-time group trip planner &amp; tracker),{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  Nomi
                </span>
                ,{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  BlooBook
                </span>
                , and{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  Newblie
                </span>
                .
              </p>
              <p>
                Previously, he contributed to product prototyping as an{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  R&amp;D Intern at Telkomsel
                </span>
                , guided campus developers as a{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  Mentor &amp; Curriculum Developer at GDGoC
                </span>
                , and mentored study groups using Flutter at{" "}
                <span className="font-medium text-[#1d1d1f] dark:text-white">
                  Mobile Innovation Lab
                </span>
                .
              </p>
            </div>

            {/* Skill & Craft Pills */}
            <div className="flex flex-wrap gap-2 mt-6">
              {[
                " Native iOS & SwiftUI",
                "🚀 Delivering 0-to-1 apps",
                "✨ Spatial & WidgetKit craft",
                "🤝 Cross-functional collaboration",
                "📱 Flutter & Mobile R&D",
              ].map((skill) => (
                <LiquidGlassPill
                  key={skill}
                  className="px-3 py-1 text-[11px] font-medium"
                >
                  <span>{skill}</span>
                </LiquidGlassPill>
              ))}
            </div>
          </LiquidGlassCard>
        </div>

        {/* SECTION 3: PROJECTS (All 7 iOS Apps Grouped Together) */}
        <div id="mobile-projects" className="flex flex-col gap-3.5 scroll-mt-6">
          <div className="px-1 mb-0.5">
            <h2 className="text-xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">
              Projects
            </h2>
          </div>

          {yourSpaceApp && (
            <AppBentoCard
              project={yourSpaceApp}
              onSelect={openModal}
              size="xl"
            />
          )}
          {fraqmentsApp && (
            <AppBentoCard
              project={fraqmentsApp}
              onSelect={openModal}
              size="large"
            />
          )}
          {kinarioApp && (
            <AppBentoCard
              project={kinarioApp}
              onSelect={openModal}
              size="large"
            />
          )}
          {omaweApp && (
            <AppBentoCard
              project={omaweApp}
              onSelect={openModal}
              size="large"
            />
          )}
          {nomiApp && (
            <AppBentoCard
              project={nomiApp}
              onSelect={openModal}
              size="small"
            />
          )}
          {bloobookApp && (
            <AppBentoCard
              project={bloobookApp}
              onSelect={openModal}
              size="small"
            />
          )}
          {newblieApp && (
            <AppBentoCard
              project={newblieApp}
              onSelect={openModal}
              size="small"
            />
          )}
        </div>

        {/* SECTION 4: EXPERIENCE (All Experiences Grouped Together) */}
        <div
          id="mobile-experience"
          className="flex flex-col gap-3.5 scroll-mt-6"
        >
          <div className="px-1 mb-0.5 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">
              Experience
            </h2>
            <span className="text-xs text-[#6e6e73] dark:text-[#86868b]">
              Tap any card for case study
            </span>
          </div>

          <ExperienceBentoCard
            img="/ada_bali.webp"
            alt="Apple Developer Academy Bali"
            pillLabel={adaExp.pillLabel}
            dotClass={adaExp.dotClass}
            title="Apple Developer Academy @ BINUS — Bali"
            subtitle="Learner • 7+ challenges & 4 App Store apps"
            heightClass="h-[300px]"
            hoverTextColor="group-hover:text-neutral-300"
            onClick={() => openExperienceModal(adaExp)}
          />
          <ExperienceBentoCard
            img="/telkomsel.webp"
            alt="Telkomsel R&D"
            pillLabel={telkomselExp.pillLabel}
            dotClass={telkomselExp.dotClass}
            title="Telkomsel — Omnichannel Experience Design"
            subtitle="Enhanced 4 GraPARI Online features • 77.5 SUS score"
            heightClass="h-[300px]"
            hoverTextColor="group-hover:text-[#ff453a]"
            objectPosition={telkomselExp.bannerPosition}
            onClick={() => openExperienceModal(telkomselExp)}
          />
          <ExperienceBentoCard
            img="/gdgoc2.webp"
            alt="Google Developer Group on Campus"
            pillLabel={gdgocExp.pillLabel}
            dotClass={gdgocExp.dotClass}
            title="Google Developer Group on Campus"
            subtitle="Mobile Dev Member & Curriculum Lead • Hackfest '24"
            heightClass="h-[280px]"
            hoverTextColor="group-hover:text-[#60a5fa]"
            onClick={() => openExperienceModal(gdgocExp)}
          />
          <ExperienceBentoCard
            img="/motion2.webp"
            alt="Mobile Innovation Lab"
            pillLabel={motionExp.pillLabel}
            dotClass={motionExp.dotClass}
            title="Mobile Innovation Laboratory"
            subtitle="Cross-platform Flutter apps for university R&D"
            heightClass="h-[280px]"
            hoverTextColor="group-hover:text-[#f87171]"
            onClick={() => openExperienceModal(motionExp)}
          />
        </div>

        {/* SECTION 5: CONTACT */}
        <div id="mobile-contact" className="flex flex-col gap-3.5 scroll-mt-6">
          <div className="px-1 mb-0.5">
            <h2 className="text-xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">
              Contact
            </h2>
          </div>

          {renderTimeInBaliCard()}
          {renderSocialsCard()}
          {renderContactCard()}
        </div>
      </div>

      {/* ========================================================================
          2. DESKTOP 3-COLUMN SYMMETRICAL BENTO GRID (lg and up)
         ======================================================================== */}
      <div
        id="desktop-home"
        className="relative z-10 hidden lg:grid lg:grid-cols-12 gap-3.5 items-start"
      >
        {/* ==================== LEFT COLUMN (4 cols) ==================== */}
        <div id="desktop-projects" className="lg:col-span-4 flex flex-col gap-3.5">
          {/* APP 1 (XL — 780px): Your Space (Largest Bento Card — replaced fraqments) */}
          {yourSpaceApp && (
            <AppBentoCard
              project={yourSpaceApp}
              onSelect={openModal}
              size="xl"
            />
          )}

          {/* APP 4 (LARGE — 520px): Omawe (moved from Nomi slot) */}
          {omaweApp && (
            <AppBentoCard
              project={omaweApp}
              onSelect={openModal}
              size="large"
            />
          )}

          {/* EXPERIENCE 2 (289px): GDGoC */}
          <div id="desktop-experience">
            <ExperienceBentoCard
              img="/gdgoc2.webp"
              alt="Google Developer Group on Campus"
              pillLabel={gdgocExp.pillLabel}
              dotClass={gdgocExp.dotClass}
              title="Google Developer Group on Campus"
              subtitle="Mobile Dev Member & Curriculum Lead • Hackfest '24"
              heightClass="h-[289px]"
              hoverTextColor="group-hover:text-[#60a5fa]"
              onClick={() => openExperienceModal(gdgocExp)}
            />
          </div>

          {/* EXPERIENCE 3 (289px): Mobile Innovation Lab */}
          <ExperienceBentoCard
            img="/motion2.webp"
            alt="Mobile Innovation Lab"
            pillLabel={motionExp.pillLabel}
            dotClass={motionExp.dotClass}
            title="Mobile Innovation Laboratory"
            subtitle="Cross-platform Flutter apps for university R&D"
            heightClass="h-[289px]"
            hoverTextColor="group-hover:text-[#f87171]"
            onClick={() => openExperienceModal(motionExp)}
          />
        </div>

        {/* ==================== CENTER COLUMN (4 cols) ==================== */}
        <div className="lg:col-span-4 flex flex-col gap-3.5">
          {/* Apple Developer Academy Bali Photo Bento (290px — /ada_bali.jpg) */}
          <ExperienceBentoCard
            img="/ada_bali.webp"
            alt="Apple Developer Academy Bali"
            pillLabel={adaExp.pillLabel}
            dotClass={adaExp.dotClass}
            title="Apple Developer Academy @ BINUS — Bali"
            subtitle="Learner • 7+ challenges & 4 App Store apps"
            heightClass="h-[290px]"
            hoverTextColor="group-hover:text-neutral-300"
            onClick={() => openExperienceModal(adaExp)}
          />

          {/* Center Open Hero Bio (320px) */}
          <div className="h-[320px] py-2 px-1 flex flex-col justify-center items-start">
            <div className="mb-3.5">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-black/10 dark:border-white/15 shadow-xs bg-white dark:bg-[#1a1a1c]">
                <Image
                  src="/logo.webp"
                  alt="Bintang Logo"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <h2 className="text-3xl sm:text-[36px] font-bold tracking-[-0.03em] text-[#1d1d1f] dark:text-white leading-[1.1]">
              Hi, I&apos;m Bintang.
              <br />
              An iOS Developer building thoughtful experiences.
            </h2>

            <div className="flex flex-wrap items-center gap-2 mt-4 text-xs text-[#6e6e73] dark:text-[#86868b]">
              <span>Currently at</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-white text-[#1d1d1f] px-3 py-1 font-semibold shadow-2xs border border-black/10">
                <span></span>
                <span>Apple Developer Academy Bali</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-5">
              <LiquidGlassButton onClick={handleCopyEmail}>
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Copied email</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4" />
                    <span>Copy email</span>
                  </>
                )}
              </LiquidGlassButton>

              <LiquidGlassButton onClick={() => setIsDrawerOpen(true)}>
                <MessageSquare className="w-4 h-4" />
                <span>Let&apos;s talk</span>
              </LiquidGlassButton>
            </div>
          </div>

          {/* APP 3 (LARGE — 520px): Kinario (moved from Kinario slot to Omawe slot) */}
          {kinarioApp && (
            <AppBentoCard
              project={kinarioApp}
              onSelect={openModal}
              size="large"
            />
          )}

          {/* APP 5 (SMALL — 240px): Nomi (moved from Nomi slot to BlooBook slot) */}
          {nomiApp && (
            <AppBentoCard
              project={nomiApp}
              onSelect={openModal}
              size="small"
            />
          )}

          {/* APP 6 (SMALL — 240px): BlooBook (moved from BlooBook slot to Newblie slot) */}
          {bloobookApp && (
            <AppBentoCard
              project={bloobookApp}
              onSelect={openModal}
              size="small"
            />
          )}

          {/* APP 7 (SMALL — 240px): Newblie (shifted down) */}
          {newblieApp && (
            <AppBentoCard
              project={newblieApp}
              onSelect={openModal}
              size="small"
            />
          )}
        </div>

        {/* ==================== RIGHT COLUMN (4 cols) ==================== */}
        <div id="desktop-about" className="lg:col-span-4 flex flex-col gap-3.5">
          {/* Top 2 Equal Square Mini-Cards (185px): About Me + Dark/Light Mode */}
          <div className="grid grid-cols-2 gap-3.5">
            {/* Square 1: About me (Click opens full-screen About bottom-sheet modal on web) */}
            <LiquidGlassCard
              interactive
              onClick={() => setIsAboutOpen(true)}
              className="relative h-[185px] p-4 flex items-center justify-center cursor-pointer group select-none"
            >
              <span className="absolute top-4 left-4 text-xs font-medium text-[#6e6e73] dark:text-[#86868b] z-20">
                About me
              </span>
              <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-full overflow-hidden border border-black/10 dark:border-white/15 shadow-inner z-20 mt-3 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/portrait2.webp"
                  alt="Bintang Al-Fath"
                  fill
                  className="object-cover"
                />
              </div>
            </LiquidGlassCard>

            {/* Square 2: Dark Mode / Light Mode Toggle (Switch centered dead-middle with 2-stage ripple transition) */}
            <div ref={bentoCardRef} className="relative h-[185px]">
              <LiquidGlassCard
                interactive
                className="relative h-full w-full p-4 flex items-center justify-center overflow-hidden"
              >
                {/* Stage 1: Expanding ripple inside the Bento switch card */}
                {bentoSpread?.active && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0.95 }}
                    animate={{ scale: 4.2, opacity: 1 }}
                    transition={{
                      duration: 0.32,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      left: bentoSpread.localX,
                      top: bentoSpread.localY,
                      width: 90,
                      height: 90,
                      marginLeft: -45,
                      marginTop: -45,
                    }}
                    className={`absolute rounded-full pointer-events-none z-10 shadow-2xl ${bentoSpread.targetTheme === "dark"
                      ? "bg-[#121212] border border-white/10"
                      : "bg-white border border-black/10"
                      }`}
                  />
                )}

                <span className="absolute top-4 left-4 text-xs font-medium text-[#6e6e73] dark:text-[#86868b] z-20">
                  {(bentoSpread ? bentoSpread.targetTheme : currentTheme) === "dark"
                    ? "Dark Mode"
                    : "Light Mode"}
                </span>
                <button
                  onClick={(e) => toggleThemeWithTransition(e, "bento")}
                  aria-label="Toggle color mode"
                  className="relative z-20 mt-3 flex items-center justify-between w-20 h-11 p-1.5 rounded-full bg-black/[0.06] dark:bg-[#1a1a1c] border border-black/[0.12] dark:border-white/[0.22] shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] cursor-pointer transition-colors"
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
                    className={`absolute top-1 bottom-1 w-9 rounded-full bg-white dark:bg-white shadow-md flex items-center justify-center ${(bentoSpread ? bentoSpread.targetTheme : currentTheme) === "dark"
                      ? "right-1"
                      : "left-1"
                      }`}
                  >
                    {(bentoSpread ? bentoSpread.targetTheme : currentTheme) === "dark" ? (
                      <Moon className="w-4 h-4 text-[#1d1d1f]" />
                    ) : (
                      <Sun className="w-4 h-4 text-[#1d1d1f]" />
                    )}
                  </motion.div>
                </button>
              </LiquidGlassCard>
            </div>
          </div>

          {/* APP 2 (LARGE — 520px): fraqments (moved from XL slot to Kinario slot) */}
          {fraqmentsApp && (
            <AppBentoCard
              project={fraqmentsApp}
              onSelect={openModal}
              size="large"
            />
          )}

          {/* EXPERIENCE 1 (545px): Telkomsel R&D */}
          <ExperienceBentoCard
            img="/telkomsel.webp"
            alt="Telkomsel R&D"
            pillLabel={telkomselExp.pillLabel}
            dotClass={telkomselExp.dotClass}
            title="Telkomsel — Omnichannel Experience Design"
            subtitle="Enhanced 4 GraPARI Online features • 77.5 SUS score"
            heightClass="h-[545px]"
            hoverTextColor="group-hover:text-[#ff453a]"
            objectPosition={telkomselExp.bannerPosition}
            onClick={() => openExperienceModal(telkomselExp)}
          />

          {/* LIVE ANALOG & DIGITAL TIME IN BALI CARD (240px) */}
          {renderTimeInBaliCard()}

          {/* Compact Socials & GitHub Card (180px) */}
          <div id="desktop-contact" className="flex flex-col gap-3.5">
            {renderSocialsCard()}
            {renderContactCard()}
          </div>
        </div>
      </div>

      {/* Minimal Bottom Centered Copyright (No Bento) */}
      <p className="relative z-10 mt-6 mb-2 text-center text-xs text-[#6e6e73] dark:text-[#86868b]">
        &copy; 2026 Bintang Al-Fath
      </p>

      {/* ========================================================================
          FLOATING BOTTOM LIQUID GLASS NAVBAR (Dousan Miao Reference Style)
         ======================================================================== */}
      <nav
        aria-label="Section navigation"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 lg:hidden"
      >
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.8 }}
          className="relative flex items-center gap-1 rounded-full p-1.5 bg-white/85 dark:bg-[#18181b]/90 backdrop-blur-2xl backdrop-saturate-[190%] border border-black/[0.1] dark:border-white/[0.2] shadow-[0_10px_30px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.95)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.28)]"
        >
          {navSections.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <motion.button
                layout
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                aria-label={item.label}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 34,
                  mass: 0.8,
                }}
                className={`relative flex items-center justify-center rounded-full cursor-pointer select-none transition-colors duration-200 ${isActive
                  ? "px-3.5 py-2 text-xs font-semibold text-white dark:text-[#1d1d1f]"
                  : "p-2.5 text-[#6e6e73] dark:text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white"
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFloatingNavPill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                      mass: 0.8,
                    }}
                    className="absolute inset-0 rounded-full bg-[#1d1d1f] dark:bg-white shadow-xs"
                  />
                )}
                <motion.span
                  layout="position"
                  className="relative z-10 flex items-center justify-center shrink-0"
                >
                  <Icon className="w-4 h-4" />
                </motion.span>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.span
                      key="label"
                      initial={{ width: 0, opacity: 0, marginLeft: 0 }}
                      animate={{ width: "auto", opacity: 1, marginLeft: 6 }}
                      exit={{ width: 0, opacity: 0, marginLeft: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                        mass: 0.8,
                      }}
                      className="relative z-10 overflow-hidden whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </motion.div>
      </nav>


      {/* Full-Screen About Me Modal */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        currentTheme={currentTheme}
        onToggleTheme={(e) => toggleThemeWithTransition(e, "generic")}
        copied={copied}
        onCopyEmail={handleCopyEmail}
        onOpenExperience={openExperienceModal}
      />

      {/* Full-Screen Project Case Study Modal */}
      <ProjectModal
        selectedProject={selectedProject}
        sheetRef={projectSheetRef}
        currentTheme={currentTheme}
        onClose={() => setSelectedProject(null)}
        onNavigate={navigateProject}
        onToggleTheme={(e) => toggleThemeWithTransition(e, "generic")}
      />

      {/* Full-Page Wave Transition Ripple Overlay */}
      <AnimatePresence>
        {pageSpread?.active && (
          <motion.div
            initial={{
              clipPath: `circle(0px at ${pageSpread.x}px ${pageSpread.y}px)`,
              opacity: 1,
            }}
            animate={{
              clipPath: `circle(${pageSpread.radius}px at ${pageSpread.x}px ${pageSpread.y}px)`,
              opacity: 1,
            }}
            exit={{ opacity: 0 }}
            transition={{
              clipPath: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.25, delay: 0.45 },
            }}
            className={`fixed inset-0 z-0 pointer-events-none ${pageSpread.targetTheme === "dark"
              ? "bg-black"
              : "bg-[#f2f2f5]"
              }`}
          />
        )}
      </AnimatePresence>

      {/* ========================================================================
          FULL-SCREEN EXPERIENCE CASE STUDY & STORYTELLING MODAL
         ======================================================================== */}
      <ExperienceModal
        experience={selectedExperience}
        allExperiences={experiences}
        onClose={() => setSelectedExperience(null)}
        onNavigate={navigateExperience}
        onSelectExperience={(exp) => setSelectedExperience(exp)}
        onSelectProject={(proj) => {
          setSelectedExperience(null);
          openModal(proj);
        }}
        currentTheme={resolvedTheme || theme}
        toggleTheme={(e) => toggleThemeWithTransition(e, "generic")}
      />

      {/* Sliding Contact Drawer */}
      <ContactDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </section>
  );
};

export default Hero;
