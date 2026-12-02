export interface Project {
  id: string;
  title: string;
  /** Short label for the left-panel project nav (defaults to the title before ':'). */
  navLabel?: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  /** Repo is private — shown in the panel with a lock, not clickable. */
  githubPrivate?: boolean;
  /** Additional labeled source links (e.g. separate app + presentation repos). */
  repos?: { label: string; url: string }[];
  /** Extra external links (e.g. a demo video, a Devpost page). */
  links?: { label: string; url: string }[];
  /** Links this build to a hackathon in `hackathons.ts` (shown as a hero on the
   *  left panel). Use for events that also appear in the hub's hero rotation. */
  hackathonId?: string;
  /** A project-only hackathon hero (not in the hub rotation). Same visual as
   *  `hackathonId`, but self-contained to this project. `award` (e.g. "1st
   *  Place") is emphasized as a badge over the photo. */
  hackathon?: { name: string; location: string; image: string; award?: string };
  /** A non-hackathon left-panel banner (org/event photo + label + location). */
  banner?: { name: string; location?: string; image: string };
  liveUrl?: string;
  /** Google Play listing URL. */
  playUrl?: string;
  heroImage?: string;
  /** CSS object-position for the center hero image (default centered). */
  heroPosition?: string;
  /** A supporting document (e.g. a design report PDF), shown as a preview card
   *  that opens the file. `cover` is a rendered first-page thumbnail. */
  report?: { url: string; label?: string; pages?: number; cover?: string };
  /** What the project's scope actually was — the constraint or gap that defined it. */
  scope?: string;
  /** How it was built — the concrete method, not a tech-stack recap. */
  approach?: string;
  /** The result — numbers where they exist, shipped/deployed state otherwise. */
  outcome?: string;
  /** One complete sentence of result, shown large beside the card on the Projects index.
   *  Falls back to the outcome's leading sentences. */
  highlight?: string;
  lessons?: string[];
  images?: string[];
  /** A draggable before/after image comparison, rendered above the Gallery. */
  beforeAfter?: {
    before: string;
    after: string;
    beforeLabel?: string;
    afterLabel?: string;
    /** CSS `aspect-ratio` value matching the images' own ratio, e.g. '1774 / 1108'. */
    aspectRatio?: string;
  };
}

export const projects: Project[] = [
  {
    id: 'tyler',
    title: 'Tyler: Autonomous Tile-Setting Robot',
    navLabel: 'Tyler - Human Friendly Robotics',
    description:
      "Mechanical design for Tyler, Human Friendly Robotics' 50 lb autonomous floor-tiling robot: a custom suction end-effector and servo-actuated tilt mechanism that place tile, LVT, and VCT flooring to ±1mm precision. Deployed live at Plaza Las Américas, Puerto Rico.",
    techStack: [
      'Autodesk Fusion',
      'GD&T',
      'Tolerance Analysis',
      'Servo Mechanisms',
      'Suction End-Effector',
    ],
    banner: {
      name: 'Human Friendly Robotics',
      image: '/projects/tyler/tyler-jobsite-wide.webp',
    },
    heroImage: '/projects/tyler/tyler-hero.webp',
    scope:
      "Design the mechanical system that lets Tyler, a 50 lb mobile robot, pick up and place tile, LVT, and VCT flooring at ±1mm accuracy — commercial flooring installation is skilled, physically taxing labor that doesn't scale, and any robot attempting it needs sub-millimeter placement to pass a real inspection, not just a demo.",
    approach:
      "Designed the 912 × 728 × 145 mm chassis base in Autodesk Fusion, sized for standard doorways, center of mass, and wheel clearance. Engineered interchangeable end-effectors — a three-pad vacuum gripper on Hitec HLS12 linear servos for LVT and VCT (staggered pad touchdown to expel air) and a hook-and-loop pad for 305 × 305 mm carpet tile. The tool-change interface uses a rabbeted lip for self-location and latches placed by moment balance of the cantilevered end-effector to limit flex against the ±1mm placement spec, swapping 8 screws for 2 quick-release latches. The PETG side panel was split into two four-screw panels to fit the printer's build volume and speed service, joined by a gasketed rabbet seam to damp vibration.",
    highlight:
      'Tyler installed flooring at 100 sq ft/hr in a live deployment at Plaza Las Américas, Puerto Rico, holding tolerance across imperfect subfloors.',
    outcome:
      'Tyler shipped: the robot installed flooring at 100 sq ft/hr in a live deployment at Plaza Las Américas, Puerto Rico, holding tolerance across real, imperfect subfloor conditions — and the split-panel design let the team make an on-site wire repair during deployment.',
    lessons: [
      'Tolerance stacks compound fast across a chassis-to-end-effector interface — treating ±1mm as a system-level constraint, not a single-part spec, is what actually held it in the field.',
      'A mechanism that works on a bench and one that survives a real jobsite are different designs; field serviceability had to be a first-class requirement from the start, not an afterthought.',
    ],
    images: [
      '/projects/tyler/tyler-suction-carriage.webp',
      '/projects/tyler/tyler-tilt-placement.webp',
      '/projects/tyler/tyler-crew.webp',
    ],
  },
  {
    id: 'stress-analysis',
    title: 'Baja Chassis FEA',
    description:
      'Finite element analysis of the Baja SAE roll cage and 4130 steel frame across front, side, and rear impact cases, iterated to cut weight without losing strength.',
    techStack: ['SolidWorks', 'FEA Simulation', 'TIG Welding', 'Laser Cutting'],
    banner: {
      name: 'Baja SAE at NJIT (Highlander Racing)',
      image: '/projects/stress-analysis/chassis.jpeg',
    },
    heroImage: '/projects/stress-analysis/baja-action-run.png',
    scope:
      'Optimize the 4130 steel spaceframe of the Baja SAE roll cage across rigorous simulated load cases — prior multi-axis impact models showed over-engineering in low-stress support tubing, adding curb weight the car did not need.',
    approach:
      'Processed CAD assemblies through 12+ iterative mechanical stress models mapping varied torsion, side-impact, and frontal-collision conditions, then mapped critical high-stress nodes against low-stress tubing lengths to target where material could actually come out.',
    highlight:
      'Cut chassis weight 12% at a 1.5× factor of safety, and the 2026 car completed a 4-hour mock endurance race with no critical failures for the first time in 5 years.',
    outcome:
      'Cut chassis weight 12% at a 1.5× factor of safety across 15g front, 10g side, and 8g rear impact cases, with tubing profile changes traced directly to the mapped stress data. A follow-on static FEA of the 4130 frame and suspension tabs saved a further 3.6 lb (4.35%) and converged tab designs toward a 1.2 factor of safety, correlated with load-rig testing. The fabricated 2026 car completed a 4-hour mock endurance race with no critical failures for the first time in 5 years.',
    beforeAfter: {
      before: '/projects/stress-analysis/chassis-frame-before.png',
      after: '/projects/stress-analysis/chassis-frame-after.png',
      beforeLabel: 'Before',
      afterLabel: 'After',
      aspectRatio: '1774 / 1108',
    },
    images: [
      '/projects/stress-analysis/stressed-chassis.jpeg',
      '/projects/stress-analysis/chassis-weld-shock-mount.png',
      '/projects/stress-analysis/baja-static-competition.png',
    ],
  },
  {
    id: 'prosthetic',
    title: 'Linear Actuator Hand',
    description:
      'A low-cost (~$100), 3D-printed hand prosthetic driven by a single linear actuator — fishing-line tendons pull the fingers into a fist so the wearer can grip and carry everyday objects.',
    techStack: ['SolidWorks', '3D Printing', 'PLA', 'Linear Actuator'],
    heroImage: '/projects/prosthetic/final-display.jpeg',
    report: {
      url: '/projects/prosthetic/linear-actuator-driven-hand-prosthetic.pdf',
      label: 'Design Report',
      pages: 19,
      cover: '/projects/prosthetic/report-cover.jpg',
    },
    scope:
      'Design and build a working hand prosthetic for under ~$120 that a single linear actuator can drive into a fist, replicating a natural grip — advanced prosthetics are expensive and often unreliable, putting a functional grip out of reach for people who just need to grab and carry everyday objects.',
    approach:
      "Modeled the palm, metacarpals, phalanges, and forearm/elbow cuff in SolidWorks and 3D-printed them in PLA at NJIT's Makerspace. Routed fishing-line tendons through the fingers to a forearm-mounted linear actuator (12V power bank + rocker switch) so one actuator stroke contracts every finger into a fist, with rubber bands acting as return springs. Fasteners were chosen per joint by load — custom PLA pins at the light finger joints, wooden dowels and metal hardware where the palm carries the actuator.",
    highlight:
      'A functioning tendon-driven prosthetic, about $100 in parts, that closes into a fist to grip and carry objects.',
    outcome:
      'A functioning tendon-driven prosthetic (~$100 in parts) that closes into a fist to grip and carry objects. Iterated straight from testing: rounded the finger slots to unlock full range of motion, and dropped the separate forearm — repurposing the elbow cuff — to cut weight. Built with Krishna, Lucas, and Erick.',
    lessons: [
      'Where the load goes decides the fastener — printed pins for the light finger joints, wooden dowels and metal hardware where the palm carries the actuator and forearm.',
      'Geometry is function: a rectangular finger slot quietly capped the range of motion until it was rounded — the small CAD details make or break the mechanism.',
      'Removing a whole part (the forearm) did more for usability than any material tweak — simplify before you optimize.',
    ],
    images: [
      '/projects/prosthetic/exploded-cad-view.jpeg',
      '/projects/prosthetic/exploded-sketch.jpeg',
      '/projects/prosthetic/descriptive-sketch.jpeg',
    ],
  },
  {
    id: 'companion-robot',
    title: 'Mauro: Wearable Companion Robot',
    navLabel: 'Mauro - Companion Robot',
    description:
      'Mauro is a ~120 mm wearable companion robot that turns to whoever taps an NFC badge, tracks them with his eyes, and greets them by name. A 7-servo head, custom firmware, and a Jetson Orin Nano running everything on-device. Currently a prototype.',
    techStack: [
      'Creo',
      'Jetson Orin Nano',
      'ROS 2',
      'XIAO RP2040',
      'Piper TTS',
      'CLIP',
      'Bluetooth LE',
    ],
    scope:
      'Design a wearable robot character that notices and greets the people who tap an NFC badge: light and gentle enough to carry on a backpack strap, expressive enough to read as alive, and running its whole software stack on-device with no cloud inference.',
    approach:
      'Modeled the head and neck in Creo: a 2-axis neck with a preloaded tapered-roller pan bearing, a direct-drive MG996R servo, and a 2:1 four-bar tilt linkage, plus a 2-axis camera-eye gimbal with synchronized eyelids. Seven servos in the head are driven by a XIAO RP2040 over a framed UART link from a Jetson Orin Nano running ROS 2, with tiered on-device perception (NFC, CLIP, and an optional vision-language model) and Piper speech.',
    highlight:
      'Mauro turns to whoever taps an NFC badge, tracks them with his eyes, and greets them by name, all running on a Jetson Orin Nano with no cloud inference.',
    outcome:
      'A prototype-stage robot with a seven-servo head, a UART link to the servo controller that passed a soak test with no missed frames, and a Jetson stack that runs entirely on-device.',
    lessons: [
      'Keeping identity deterministic (an NFC UID plus a local lookup) takes vision out of identification entirely, which is simpler and safer than recognizing faces.',
      'Measure before you trust a number: the geometry check showed he only pans freely if seated far enough out from the neck, and with no published precedent for walking loads on a printed bearing, the plan is to measure it with a phone accelerometer.',
      'Small toolchain details cost real time: in the RP2040 core, attach(N) takes raw GPIO numbers, not the XIAO D labels, so the D-macros are the only safe way to name a pin.',
    ],
  },
  {
    id: 'shpe-app',
    title: 'SHPE Mobile App',
    description:
      "SHPE NJIT's official mobile app — the first student-built app in NJIT history, shipped in 27 days and now live on the App Store (5.0★) and Google Play. A cross-platform hub for events, QR check-in, a social feed, and a seasonal points leaderboard.",
    techStack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL'],
    githubUrl: 'https://github.com/njitshpe/shpe-app',
    githubPrivate: true,
    liveUrl: 'https://apps.apple.com/us/app/shpe-njit/id6757627370',
    playUrl: 'https://play.google.com/store/apps/details?id=com.shpenjit.officialapp&hl=en_US',
    banner: {
      name: 'Society of Hispanic Professional Engineers',
      location: 'New Jersey Institute of Technology',
      image: '/social/shpe-convention.png',
    },
    heroImage: '/projects/shpe-app/app-store-listing.png',
    heroPosition: 'top',
    scope:
      'Ship one app the chapter lives in — events and RSVP, QR attendance check-in, a moderated social feed, and a points system that makes involvement visible — for members, alumni, and guests alike. The chapter had been running on a patchwork of email blasts, a shared calendar, GroupMe, and Instagram, so events got missed and involvement was invisible.',
    approach:
      'Built a cross-platform Expo / React Native app (TypeScript, Expo Router) on a Supabase backend — PostgreSQL with row-level security and Deno edge functions for admin actions, QR check-in tokens, and account deletion. Layered in a moderated social feed (blocking + reporting), a seasonal points leaderboard, committee pages, role-based admin dashboards, push notifications, Sign in with Apple, and multi-step onboarding for students, alumni, and guests. A Cloudflare Worker serves branded event-share links off events.shpenjit.org.',
    highlight:
      'Live on the App Store (5.0★) and Google Play as SHPE’s highest-rated app nationally, built by a 3-person team in 27 days and used by 300 users in its first month.',
    outcome:
      "Live as SHPE NJIT on the App Store (5.0★, Education) and Google Play — SHPE's highest-rated app nationally, built by a 3-person team in 27 days and used by 300 users in its first month. The chapter's daily hub for events, check-in, and recognition, and the first student-built app in NJIT history.",
    images: [
      '/projects/shpe-app/app-store-home-feed.jpg',
      '/projects/shpe-app/app-store-events-calendar.jpg',
      '/projects/shpe-app/app-store-social-feed.jpg',
      '/projects/shpe-app/app-store-event-checkin.jpg',
      '/projects/shpe-app/app-store-leaderboard.jpg',
      '/projects/shpe-app/app-store-chat-messaging.jpg',
      '/projects/shpe-app/app-store-game-hub.jpg',
    ],
  },
  {
    id: 'shpe-web',
    title: 'NJIT SHPE Website',
    description:
      "The official website for NJIT's SHPE chapter (shpenjit.org) — a fast, animated Next.js site spanning events, the annual Gala, convention, sponsors, programs, and team, with a self-serve admin dashboard the e-board uses to publish events.",
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
    githubUrl: 'https://github.com/shpewebmaster/website',
    githubPrivate: true,
    liveUrl: 'https://shpenjit.org',
    banner: {
      name: 'Society of Hispanic Professional Engineers',
      location: 'New Jersey Institute of Technology',
      image: '/projects/shpe-web/group.jpeg',
    },
    heroImage: '/projects/shpe-web/gala-home.jpg',
    heroPosition: 'top',
    scope:
      "Build one polished, maintainable site for everything the chapter does — events, the annual Gala, convention, sponsorships, programs, and team — that the e-board can keep current themselves. The prior web presence was scattered and stale: a site the e-board couldn't touch without a developer, plus one-off microsites spun up for each event.",
    approach:
      'Built shpenjit.org with Next.js (App Router) and TypeScript, styled in Tailwind, with motion from Framer Motion and GSAP and WebGL backdrops via OGL. Wired a calendar-backed events feed, a Resend-powered contact flow, and an admin dashboard for the e-board to publish events — plus dedicated microsites for the Gala (with its own sponsor deck), Convention, InternSHPE, and SHPEtinas.',
    outcome:
      "Live at shpenjit.org as the chapter's front door — one codebase serving the whole org, animated and responsive, that the e-board maintains long after the developer graduates.",
    lessons: [
      'A shared design system across a dozen page types is what keeps a multi-purpose org site from fracturing into a dozen mismatched microsites.',
      'Shipping a self-serve admin makes maintainability a feature — the site stays current after the person who built it moves on.',
    ],
    images: [
      '/projects/shpe-web/gala-itinerary-design.jpg',
      '/projects/shpe-web/eboard-design.jpg',
      '/projects/shpe-web/shpetinas.png',
      '/projects/shpe-web/convention.png',
    ],
  },
  {
    id: 'autonomous-robot',
    title: 'Autonomous Robot Simulator',
    description:
      'A from-scratch 2D simulator for autonomous robot navigation — a differential-drive robot that steers itself to clicked waypoints with a proportional controller, plus manual keyboard driving and a live trajectory trail. Built in Python with Pygame.',
    techStack: ['Python', 'Pygame', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/SJossue/Autonomous_Robot',
    banner: {
      name: 'Differential-Drive Robot',
      location: 'Waypoint navigation · Python + Pygame',
      image: '/projects/autonomous-robot/simulator.jpg',
    },
    heroImage: '/projects/autonomous-robot/loop.jpg',
    scope:
      'Build a 2D simulator from scratch where a two-wheeled robot can be driven by hand and can also navigate itself to a target, so both the motion model and the control law are visible and tunable — differential-drive kinematics and closed-loop control are hard to feel from equations alone.',
    approach:
      'Modeled a differential-drive robot in Python / Pygame — pose integrated from independent left and right wheel velocities (x and y from the average wheel speed along the heading, θ from their difference over the wheelbase). For autonomy, a proportional controller reads the Euclidean distance and heading error to a clicked waypoint (target angle via atan2, error normalized to [-π, π]) and sets the wheel speeds with separate angular (0.5) and linear (0.3) gains, arriving within a 5-pixel threshold. Shipped three modes — manual (W/S and Q/A drive each wheel), fully autonomous, and a combined mode that hands control to the autopilot on a click and returns it on arrival — with a live velocity/heading readout, a body-frame axis overlay, and a rendered path trail.',
    outcome:
      'A working navigation sandbox: click anywhere and the robot turns and drives to the point, tracing its path as it goes — or take the wheels yourself. Building the loop by hand made the gain tradeoff tangible: too much linear gain and it overshoots the turn, too little and it crawls.',
    lessons: [
      'Differential-drive motion is only a few lines of integration — but watching the pose update live is what finally made the kinematics click.',
      'A proportional controller is the smallest thing that already "looks autonomous"; tuning its two gains taught me more about control than any amount of reading about PID.',
      'Keeping manual, autonomous, and hand-off as separate modes over one robot model made it easy to compare driving it against watching it drive itself.',
    ],
  },
  {
    id: 'data-cool',
    title: 'DataCool: Data Center Optimization',
    navLabel: 'DataCool - Claude Hackathon',
    description:
      'A machine learning system that predicts server hotspots and redistributes workloads across data center racks before they overheat — 94% prediction accuracy with a 75% drop in critical incidents. Built in 4 hours at the Claude NJIT Hackathon (1st Place).',
    techStack: ['Python', 'scikit-learn', 'SHAP', 'Streamlit', 'Three.js'],
    githubUrl: 'https://github.com/GurmeherSingh/DataCool',
    hackathon: {
      name: 'Claude NJIT Hackathon',
      location: 'Newark, NJ',
      image: '/projects/data-cool/winners-photo.jpeg',
      award: '1st Place',
    },
    heroImage: '/projects/data-cool/team-brainstorming.jpeg',
    scope:
      'Predict which data-center racks will overheat before they do, then automatically generate a workload-migration plan that respects thermal physics, migration cost, and capacity limits — data-center cooling today is mostly reactive, static thresholds and manual intervention, so thermal spikes surface as hardware failure or wasted, over-provisioned cooling.',
    approach:
      'Trained a Histogram Gradient Boosting classifier with SHAP interpretability for per-rack risk scoring, then paired it with a constraint-satisfaction optimizer and a thermal-coupling simulation that models heat between adjacent racks — sorting high-risk racks, finding cool receivers, and costing each transfer by CPU load × distance. Surfaced it all in a Streamlit dashboard with interactive 3D/2D heatmaps and before/after comparison.',
    highlight:
      'Hit 94% prediction accuracy and cut hotspots from 4 to 1 (75%) in simulation, winning 1st place at the Claude NJIT Hackathon 2025.',
    outcome:
      'Hit 94% prediction accuracy and cut hotspots 4 → 1 (75%), dropping peak rack temperature from 78.3°C to 71.2°C in simulation — 1st place at the Claude NJIT Hackathon 2025. Built in 4 hours with Yahil, Guru, and Sergio.',
    lessons: [
      'Constraint satisfaction is a balancing act — thermal physics pulls against migration cost and capacity, and the optimizer is only as good as how you price the tradeoff.',
      'SHAP kept the model out of black-box territory; on a critical path, an explainable 94% beats an opaque 96%.',
    ],
    images: [
      '/projects/data-cool/thermal-visualizer.jpeg',
      '/projects/data-cool/during-optimization.jpeg',
      '/projects/data-cool/complete-optimization.jpeg',
    ],
  },
  {
    id: 'forge',
    title: 'Forge: AI Embedded Platform',
    navLabel: 'Forge - CMU TartanHacks',
    description:
      'AI-powered embedded development from your phone — describe a device in plain language and Forge generates hardware-aware firmware, compiles it in the cloud, and flashes your ESP32 over the air. No laptop, no USB. Built at TartanHacks 2026 (CMU).',
    techStack: ['React Native', 'ESP32', 'PlatformIO', 'Dedalus AI', 'REST APIs'],
    repos: [
      { label: 'App & Firmware', url: 'https://github.com/YRCV/cmu_tartanhacks26' },
      { label: 'Presentation', url: 'https://github.com/SJossue/tartanhacks-present' },
    ],
    hackathonId: 'cmu',
    heroImage: '/projects/forge/forge-hero.jpg',
    scope:
      'Collapse the entire embedded-development workflow onto a phone: let anyone describe device behavior in plain language and have working firmware land on real hardware, wirelessly — getting started with hardware is normally gated behind desktop IDEs, USB-tethered flashing, and knowing C/C++, pin maps, and datasheets.',
    approach:
      'Built a React Native (Expo) app that sends intent to Dedalus Labs AI agents, which generate hardware-aware Arduino code and validate it. A cloud service compiles the firmware with the PlatformIO CLI and pushes it to the ESP32 over the air via ArduinoOTA, then the app auto-generates a control GUI — sliders, toggles, and live indicators — from the components in the request.',
    highlight:
      'Demoed at TartanHacks 2026 (CMU): speak or type “add a servo on pin 9 that sweeps,” and about 15 seconds later the board is running it, with no IDE and no cable.',
    outcome:
      'A working mobile-first platform demoed at TartanHacks 2026 (CMU): speak or type "add a servo on pin 9 that sweeps," and ~15 seconds later the board is running it — no IDE, no cable. Built with Yahil and Eren.',
    lessons: [
      'Cloud-compiling for constrained hardware means treating the toolchain itself as a service — the phone never touches a compiler.',
      'OTA safety (verification, an offline-during-flash state, auto-restart) matters as much as the code generation; a bad flash can brick the only device in the room.',
      'Auto-generating the control UI from the detected components is what makes it feel finished — the generated code is only half the product.',
    ],
    images: [
      '/projects/forge/ai1.jpeg',
      '/projects/forge/code1.jpeg',
      '/projects/forge/config1.jpeg',
    ],
  },
  {
    id: 'reunion',
    title: 'Reunion: Group Travel Agent',
    navLabel: 'Reunion - AWS Agentic AI',
    description:
      "A messaging-native travel planning agent that lives in the group chat — it detects when a trip is forming, remembers each person's constraints, and turns casual chatter into concrete coordination: polls, itineraries, and a next step. Built at the Agentic AI Hackathon (SF).",
    techStack: ['TypeScript', 'RocketRide', 'XTrace', 'Butterbase', 'Neo4j', 'iMessage'],
    githubUrl: 'https://github.com/pleyva2004/Reunion',
    hackathon: {
      name: 'AWS Agentic AI Hackathon',
      location: 'San Francisco, CA',
      image: '/hackathons/aws-hackathon.jpeg',
    },
    heroImage: '/projects/reunion/imessage.jpg',
    scope:
      "Build an agent that stays inside iMessage, notices when a trip is forming, remembers each person's constraints, and proposes the next concrete coordination step — a single visible loop wiring five sponsor tools end to end. Friend groups plan trips in the group chat, but the planning state (who's in, what dates, dietary needs, budget) scatters across dozens of messages until momentum dies.",
    approach:
      "Wrote a TypeScript spine — message → on-device gate → extract → route → plan → next action → reply. A cheap local gate wakes only on travel intent so normal chatter never hits the cloud. RocketRide extracts destination, dates, constraints, and preferences; XTrace holds durable per-person and group memory with belief revision (a newer fact supersedes a stale one); Butterbase stores trips, participants, polls, and plan state; and a Neo4j culture graph maps each friend's heritage to food and destination picks. Photon / Spectrum carry it over iMessage. Every layer degrades to an in-memory stub, so the team could build different pieces in parallel and still run the whole loop on day one.",
    highlight:
      'Demoed at the Agentic AI Hackathon in San Francisco: drop “we should go to Mexico City in July” into the chat and Reunion posts back a dated itinerary built around each person’s constraints.',
    outcome:
      'A working end-to-end agent demoed at the Agentic AI Hackathon in San Francisco: drop "we should go to Mexico City in July" into the chat and Reunion extracts the trip, folds in each person\'s constraints (weekends-only, vegetarian), and posts back a dated itinerary — then revises its memory when someone changes their availability. Built with Pablo, Kevin, and Ethan.',
    lessons: [
      'A cheap on-device gate before any cloud call is what makes an always-listening chat agent usable — it wakes on intent instead of reacting to every message.',
      'Separating durable memory (XTrace) from application state (Butterbase) kept "what we believe about people" from tangling with "the current trip record" — and made belief revision a first-class feature.',
      'Stubbing every external tool behind one interface let the team build separate layers in parallel and still demo the full loop from day one.',
    ],
    images: [
      '/projects/reunion/hackathon-cover.jpg',
      '/projects/reunion/pipeline.jpg',
      '/projects/reunion/terminal.jpg',
    ],
  },
  {
    id: 'recall',
    title: 'Recall: Ambient Memory',
    navLabel: 'Recall - HackPrinceton',
    description:
      'A privacy-first ambient memory companion — a tiger that sits on a shelf, watches the room, and remembers events (not video). Ask it what happened in plain English. Built at HackPrinceton 2026.',
    techStack: ['Python', 'FastAPI', 'YOLOv8', 'Raspberry Pi', 'Next.js', 'Three.js'],
    githubUrl: 'https://github.com/SJossue/hackprinceton',
    links: [
      { label: 'Demo Video', url: 'https://www.youtube.com/watch?v=G01OBUhdJ_A' },
      { label: 'Devpost', url: 'https://devpost.com/software/recall-7oecuy' },
    ],
    hackathon: {
      name: 'HackPrinceton',
      location: 'Princeton, NJ',
      image: '/hackathons/princeton-hackathon.jpeg',
    },
    heroImage: '/projects/recall/dashboard.jpg',
    heroPosition: 'top',
    images: ['/projects/recall/floorplan.jpg', '/projects/recall/ambient.jpg'],
    scope:
      'Build an ambient device that remembers what happens in a room and answers questions about it in plain English — without ever recording or transmitting video. Rooms forget: where did I leave my keys, did I take my meds — the space saw all of it, but nobody can ask it, and an always-on camera could answer but no one wants their living room streamed to the cloud.',
    approach:
      "Housed a Raspberry Pi 4 and camera in a tiger that streams frames only over the LAN. A laptop runs YOLOv8 + ByteTrack to reduce the stream to structured events ('bottle placed on the desk in the Living Room') in SQLite. A FastAPI backend feeds recent events to K2 Think V2 (Claude Opus as failover) to answer questions, speaks answers via ElevenLabs, and drives two surfaces — a Next.js editorial dashboard and a phone-stand ambient display whose Three.js particle cloud morphs through idle → listening → thinking → answer. Video never leaves the tiger; only short text events cross any wire.",
    highlight:
      'Demoed at HackPrinceton 2026: ask “did I take my meds?” and it answers from what it actually saw, and drafts (never sends) a caregiver text when a scheduled med is missed.',
    outcome:
      "A working privacy-first memory companion demoed at HackPrinceton 2026 — ask 'did I take my meds?' and it answers from what it actually saw, with a proactive agent that drafts (never sends) a caregiver text when a scheduled med is missed. Built with Sunghoo, Ariji, and Jeeyan across the CV, hardware, and frontend.",
    lessons: [
      'Reducing video to text events at the edge is what makes the whole thing private and shippable — the LLM reasons over kilobytes of structured logs, not pixels.',
      'A dual-LLM path (K2 primary, Claude failover, safe fallback) kept the demo answering even when a provider hiccupped — reliability is a feature under stage lights.',
      'The ambient display sold the idea as much as the pipeline did — the particle cloud morphing from "thinking" to "answer" is what made the device feel alive.',
    ],
  },
];
