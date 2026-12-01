import { projects } from "./index";

export type ProjectItem = (typeof projects)[number];

// Short, punchy 1-line captions for the 7 iOS apps
export const shortTaglines: Record<string, string> = {
  "Your Space": "On-device AI constellation journal",
  fraqments: "3D spatial moments journal & Live Activities",
  Kinario: "Scenario-based puzzle game on handling children",
  Omawe: "Live group trip awareness & Lock Screen tracking",
  Nomi: "Interactive body safety education for kids",
  BlooBook: "Digital polaroid & stamp memory scrapbook",
  Newblie: "Learn conversational Balinese words & phrases",
};

// 9 Curated in-app screenshots for Your Space
export const yourSpaceScreenshots = [
  {
    src: "/yourspace/yourspace_constellation.webp",
    badge: "Sky Canvas",
    title: "Interactive Zero-G Constellation Sky",
    caption:
      "Concentric night-sky graph displaying 4-, 6-, and 8-pointed emotion stars linked by glowing AI and tag wires with Liquid Glass navigation.",
  },
  {
    src: "/yourspace/yourspace_entry.webp",
    badge: "Multi-Modal Entry",
    title: "Fused Emotion Star, Guiding Prompt & Voice Note",
    caption:
      "Detailed entry view combining multi-emotion star fusion (with Unfuse toggle), AI guiding prompts, rich text, and inline voice note playback.",
  },
  {
    src: "/yourspace/yourspace_summary.webp",
    badge: "Monthly Hub",
    title: "Your Monthly Summary & Month in Stars",
    caption:
      "Monthly reflection hub pairing your mapped IAU constellation (Auriga — The Charioteer) with on-device Apple Intelligence overview cards.",
  },
  {
    src: "/yourspace/yourspace_emotional_landscape.webp",
    badge: "Mood Matrix",
    title: "Emotional Landscape & Weeks in Stars",
    caption:
      "Interactive star calendar with daily entry counts, Pleasant/Neutral/Unpleasant breakdowns, and poetic weekly star cards.",
  },
  {
    src: "/yourspace/yourspace_monthly_constellation.webp",
    badge: "IAU Constellation",
    title: "Monthly Constellation Show & Share",
    caption:
      "Maps your completed month to one of 88 official IAU constellations with synthesized stereo music and 1080p60 video/image export.",
  },
  {
    src: "/yourspace/yourspace_weekly_stars.webp",
    badge: "Weekly Recap",
    title: "Weekly Landscape & Poetic Star Clusters",
    caption:
      "Generates AI-titled weekly star constellations ('Ideas on the road') weaving the emotional arc of your week into a shareable keepsake.",
  },
  {
    src: "/yourspace/yourspace_biggest_theme.webp",
    badge: "Smart Themes",
    title: "AI-Clustered Theme Timeline",
    caption:
      "Chronological mood-star timeline grouping entries around recurring themes across the month with photo and voice-note indicators.",
  },
  {
    src: "/yourspace/yourspace_insight.webp",
    badge: "AI Overview",
    title: "On-Device Synthesis & Linked Source Journals",
    caption:
      "Apple Intelligence synthesizes subtle emotional patterns across entries while transparently citing the exact source journals underneath.",
  },
  {
    src: "/yourspace/yourspace_snippet.webp",
    badge: "Snippets",
    title: "Resonant Quotes & Memory Recall",
    caption:
      "Surfaces memorable lines directly from your past entries—also rotating every 4 hours on iOS Home Screen Snippets widgets.",
  },
];

// 10 Landscape in-game screenshots for Kinario
export const kinarioScreenshots = [
  {
    src: "/kinario/kinario_mainmenu.webp",
    badge: "Main Menu",
    title: "Interactive Hub & Audio Settings",
    caption:
      "Vibrant animated main menu providing instant navigation to Start, Guidebook, and custom SFX/BGM controls.",
  },
  {
    src: "/kinario/kinario_levelselect.webp",
    badge: "Level Select",
    title: "Chapter Progression & Star Ratings",
    caption:
      "Overview across School, Playground, and Swimming Pool chapters with unlocked star badges and upcoming stories.",
  },
  {
    src: "/kinario/kinario_uncompletedlevel.webp",
    badge: "Gameplay",
    title: "Active Scenario Puzzle",
    caption:
      "Drag-and-drop empathetic dialogue and action tokens into drop zones while the attempt meter tracks choices.",
  },
  {
    src: "/kinario/kinario_completedlevel.webp",
    badge: "Resolution",
    title: "Successful Scenario Completion",
    caption:
      "Visualizing character emotional shifts from distress to relief as empathetic responses calm the situation.",
  },
  {
    src: "/kinario/kinario_result.webp",
    badge: "Summary",
    title: "Chapter Result & Empathy Tips",
    caption:
      "Performance evaluation awarding 1-3 stars with actionable Whole-Brain Child parenting and childcare takeaways.",
  },
  {
    src: "/kinario/kinario_helpjojohint.webp",
    badge: "Hint System",
    title: "Contextual Guidance & Emotional Needs",
    caption:
      "In-game guidance modal detailing Rhodey or Jojo's emotional state and providing hints when a choice is mismatched.",
  },
  {
    src: "/kinario/kinario_helpjojominigame.webp",
    badge: "Mini-Game",
    title: "Save Jojo Arcade Water Rescue",
    caption:
      "Aim and throw the lifebuoy within 3 attempts, then rapidly tap the tension bar to pull Jojo safely out of the pool.",
  },
  {
    src: "/kinario/kinario_guidebook.webp",
    badge: "Guidebook",
    title: "Illustrated Whole-Brain Child Handbook",
    caption:
      "Visual handbook breaking down 'Connect and Redirect', 'Name it to Tame it', and 'Engage, Don't Enrage'.",
  },
  {
    src: "/kinario/kinario_reference.webp",
    badge: "References",
    title: "Scientific Citations & Literature",
    caption:
      "Academic foundation acknowledging Dr. Daniel J. Siegel, M.D. and Dr. Tina Payne Bryson, Ph.D.'s clinical research.",
  },
  {
    src: "/kinario/kinario_aboutus.webp",
    badge: "About Us",
    title: "Team Vision & Origin Mission",
    caption:
      "The story of why the Apple Developer Academy team built Kinario to prepare first-time child-community volunteers.",
  },
];

// 10 Curated in-app screenshots for Omawe
export const omaweScreenshots = [
  {
    src: "/omawe_1.webp",
    badge: "Invitation",
    title: "Wax-Sealed Envelope & Deep-Link Onboarding",
    caption:
      "Digital invitation envelope displaying the shared destination, organizer details, and 1-tap join code without forced sign-ups.",
  },
  {
    src: "/omawe_2.webp",
    badge: "Roster",
    title: "Participant List & Convergence Status",
    caption:
      "Real-time group roster tracking member readiness, departure timestamps, and live en-route states across the convoy.",
  },
  {
    src: "/omawe_3.webp",
    badge: "Live Tracking",
    title: "Interactive MapKit Group Radar",
    caption:
      "Dynamic MapKit canvas rendering real-time member coordinates, customized member pins, and convergence paths toward the destination.",
  },
  {
    src: "/omawe_4.webp",
    badge: "Convergence",
    title: "Normalized Journey Progress Bar",
    caption:
      "Visual journey completion line showing normalized road distance and relative positioning toward the shared finish line.",
  },
  {
    src: "/omawe_5.webp",
    badge: "Live Activity",
    title: "Lock Screen & Dynamic Island Awareness",
    caption:
      "Sub-2-second glanceable status powered by ActivityKit, delivering ambient ETA updates without unlocking the device.",
  },
  {
    src: "/omawe_8.webp",
    badge: "Real-Time ETA",
    title: "Live Navigation & Traffic Alerts",
    caption:
      "Calculated arrival metrics factoring in traffic delays, live speed changes, and one-tap 'Gonna be late' delay broadcasting.",
  },
  {
    src: "/omawe_7.webp",
    badge: "Member State",
    title: "Individual Speed & Status Badges",
    caption:
      "Granular participant cards detailing current travel speed, remaining distance, and customized driver delay notifications.",
  },
  {
    src: "/omawe_8.webp",
    badge: "Trip Summary",
    title: "Trip-End Completion & Overview",
    caption:
      "Post-trip debrief summarizing overall group travel duration, total convoy distance, and average transit speed.",
  },
  {
    src: "/omawe_9.webp",
    badge: "Performance",
    title: "2x2 Performance Metrics Dashboard",
    caption:
      "Permanent trip stats featuring group top speed, individual driving contributions, and Douglas-Peucker simplified route polylines.",
  },
  {
    src: "/omawe_10.webp",
    badge: "Social Share",
    title: "9:16 Story Card & Animated Route Replay",
    caption:
      "Exportable animated video replay and Instagram Story cards to commemorate the shared road trip.",
  },
];

// 9 Curated in-app screenshots for Nomi
export const nomiScreenshots = [
  {
    src: "/nomi_1.webp",
    badge: "Welcome",
    title: "Warm Mascot Introduction & Accessible UI",
    caption:
      "Nomi the friendly hedgehog welcomes young learners with cheerful audio greetings, soft pastel palettes, and accessible rounded typography designed for early readers.",
  },
  {
    src: "/nomi_2.webp",
    badge: "Profile Setup",
    title: "Personalized Child Profile & Zero-PII Setup",
    caption:
      "On-device child profile customization allowing kids to pick avatars and names without collecting emails, tracking IDs, or personal identifiers.",
  },
  {
    src: "/nomi_3.webp",
    badge: "Character Voice",
    title: "Personalized Audio Narration & Emotional Safety",
    caption:
      "Dynamic voice greeting addressing the child by name with gentle pacing, establishing an empathetic, reassuring tone before entering sensitive learning chapters.",
  },
  {
    src: "/nomi_4.webp",
    badge: "Adventure Hub",
    title: "Topic Modules & Boundary Curriculum",
    caption:
      "Structured learning paths spanning Body Parts & Boundaries, Personal Hygiene, and Saying No, tracked via child-friendly completion badges.",
  },
  {
    src: "/nomi_5.webp",
    badge: "Roadmap",
    title: "5-Level Winding Progression Journey",
    caption:
      "Gamified winding path guiding children through 5 bite-sized interactive milestones, transforming abstract safety rules into an encouraging adventure.",
  },
  {
    src: "/nomi_6.webp",
    badge: "Storybook",
    title: "Landscape Storybook: The Swimsuit Rule",
    caption:
      "Illustrated 16:9 interactive storybook introducing the fundamental Swimsuit Rule: 'The parts your swimsuit covers belong only to you' with synchronized tap-to-read audio.",
  },
  {
    src: "/nomi_7.webp",
    badge: "Body Anatomy",
    title: "Level 2: Flip-Card Anatomy & Body Autonomy",
    caption:
      "Child-friendly illustrated body map with interactive flip cards explaining private vs. public parts in anatomically accurate, shame-free terms.",
  },
  {
    src: "/nomi_8.webp",
    badge: "Tactile Sorting",
    title: "Level 3: Safe vs. Unsafe Touch Sorting Game",
    caption:
      "Tactile drag-and-drop gameplay training children to identify comfortable touches (comforting high-fives) versus unsafe touches, backed by immediate audio feedback.",
  },
  {
    src: "/nomi_9.webp",
    badge: "Trust Contract",
    title: "Level 5: Digital Pinky Promise & Parent Safety Pact",
    caption:
      "Interactive bonding ritual sealing a mutual trust contract between child and caregiver, reinforcing that uncomfortable touches are never the child's fault.",
  },
];

// 6 Curated in-app screenshots for BlooBook
export const bloobookScreenshots = [
  {
    src: "/bloobook_1.webp",
    badge: "Branding",
    title: "Minimalist Brand Identity & Splash Screen",
    caption:
      "Gentle pastel blue launch screen featuring BlooBook's custom embossed journal emblem and ocean wave motif.",
  },
  {
    src: "/bloobook_2.webp",
    badge: "Library",
    title: "Collection Hub & Memory Carousel",
    caption:
      "Dual-tiered overview showing recent polaroid memory carousels, customizable album covers, and categorized trip binders.",
  },
  {
    src: "/bloobook_3.webp",
    badge: "Camera Studio",
    title: "Real-Time Stamp & Polaroid Viewfinder",
    caption:
      "Custom camera overlay framing live camera streams directly within perforated stamp edges and retro polaroid viewfinders.",
  },
  {
    src: "/bloobook_4.webp",
    badge: "Framing & Notes",
    title: "Interactive Crop, Aspect Framing & Story Notes",
    caption:
      "Precision pan/zoom adjustments inside 6 stamp and polaroid frames, pairing visual memories with titles and 30-word personal notes.",
  },
  {
    src: "/bloobook_5.webp",
    badge: "Memories Grid",
    title: "Chronological Showcase & Inspection Sheet",
    caption:
      "Visual grid of all captured memories with high-resolution inspection sheets, date stamps, and instant deletion management.",
  },
  {
    src: "/bloobook_6.webp",
    badge: "Scrapbook Canvas",
    title: "Free-Form Multi-Touch Scrapbook Workspace",
    caption:
      "Tactile canvas editor supporting simultaneous pan, pinch, and rotation, draggable stickers, layered text, and vintage paper textures.",
  },
];

// Curated in-app screenshots for Newblie
export const newblieScreenshots = [
  {
    src: "/project5.webp",
    badge: "Flashcard Deck",
    title: "3D Stack & Gesture-Driven Flashcards",
    caption:
      "Physics-based flashcard stack with dynamic scaling, negative vertical offsets, and drag-momentum rotation for tactile Balinese vocabulary practice.",
  },
];

export const getProjectStatus = (project: (typeof projects)[0]) => {
  // fraqments, Kinario, and Omawe are live on the App Store
  if (
    project.title.toLowerCase() === "fraqments" ||
    project.link.includes("apps.apple.com")
  ) {
    return {
      label: "App Store",
      dotClass: "bg-emerald-500 shadow-[0_0_8px_#10b981]",
      ctaLabel: "View on App Store",
    };
  }
  if (project.link.includes("testflight")) {
    return {
      label: "TestFlight",
      dotClass: "bg-sky-400 shadow-[0_0_8px_#38bdf8]",
      ctaLabel: "Join TestFlight",
    };
  }
  return {
    label: "Shipped",
    dotClass: "bg-emerald-500 shadow-[0_0_8px_#10b981]",
    ctaLabel: "View on GitHub",
  };
};
