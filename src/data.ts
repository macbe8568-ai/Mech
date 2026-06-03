import { Project, Material, ProcessStep } from "./types";

export const MATERIALS: Material[] = [
  {
    id: "mat-gps-tracker",
    name: "MechTech Advanced GPS Tracker",
    category: "hardware",
    origin: "Tech Labs, Jabalpur Sourcing",
    description: "An exceptional vehicle monitoring unit with real-time ignition status sensing, dynamic geofencing, speed limit alarms, and overvoltage circuit protection. Designed for Indian cargo vehicles.",
    colorHex: "#0D9488"
  },
  {
    id: "mat-tracking-engine",
    name: "MechTech Fleet SaaS Engine",
    category: "software",
    origin: "MechTech Dev Center",
    description: "Cloud-hosted fleet management panel equipped with multi-vehicle map streaming, history routes playback, and detailed automated fuel and speed reporting charts.",
    colorHex: "#2563EB"
  },
  {
    id: "mat-cctv-dome",
    name: "NightVision IP surveillance Smart Dome",
    category: "security",
    origin: "Surveillance Sourcing Hub",
    description: "Full HD weather-safe network camera with starlight night-mode, AI-based intrusion outline detection, dual-mic audio, and local storage micro-SD card slots.",
    colorHex: "#DC2626"
  },
  {
    id: "mat-motion-sensors",
    name: "Zigbee Motion IoT Cluster",
    category: "sensors",
    origin: "IoT Core India",
    description: "Energy-efficient compact motion sensors that trigger instant alerts upon perimeter breach. Syncs with central local hubs to sound physical buzzers.",
    colorHex: "#F59E0B"
  },
  {
    id: "mat-mounts",
    name: "Rigid Industrial Steel Mounts",
    category: "hardware",
    origin: "Jabalpur Fabricators, beside Shivani Plywood",
    description: "Heavy-duty anti-corrosion brackets customized to hold heavy pan-tilt surveillance assemblies steady, surviving extreme Jabalpur summer heat and heavy monsoons.",
    colorHex: "#4B5563"
  },
  {
    id: "mat-security-soft",
    name: "MechTech SmartVMS Enterprise",
    category: "software",
    origin: "MechTech Security Labs",
    description: "Video management console offering responsive video grid streams, intelligent motion triggers, video file compression, and direct secure remote access on smartphones.",
    colorHex: "#10B981"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-fleet",
    title: "Madan Mahal Fleet Tracking",
    subtitle: "85-Vehicle Cargo Fleet Deployment",
    location: "Madan Mahal, Jabalpur",
    category: "GPS Fleet Tracking",
    year: "2025",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "Assisted a prominent commercial transporting enterprise based in Madan Mahal by implementing our vehicle-locking smart GPS tracking. Solved major diesel-theft issues and streamlined exact arrival timelines across key Madhya Pradesh supply corridors.",
    materials: ["mat-gps-tracker", "mat-tracking-engine"],
    architectureHighlights: [
      "Sealed hardwired GPS integration with live fuel-level sensor probes",
      "Configured 25+ geo-fencing borders at warehouses in Jabalpur & Katni",
      "Established automatic SMS and WhatsApp alerts for driver overspeeding",
      "Consolidated historical reports resulting in a 22% reduction in fuel costs"
    ]
  },
  {
    id: "proj-tower",
    title: "Vijay Nagar IT Tower CCTV",
    subtitle: "Complete Multi-Floor Network Surveillance",
    location: "Vijay Nagar, Jabalpur",
    category: "Surveillance Systems",
    year: "2024",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "Designed a major commercial security system featuring 76 networked dome cameras across lobbies, elevators, server domains, and underground parking lots. Connected back to our centrally located SmartVMS client.",
    materials: ["mat-cctv-dome", "mat-mounts", "mat-security-soft"],
    architectureHighlights: [
      "Formulated continuous 24/7 recording loop storing up to 45 days in RAID-6 array",
      "Installed anti-dust protective steel shields designed near Shivani Plywood",
      "Enabled night-vision smart tracking sensors pinpointing building entrances",
      "Organized direct secure remote streaming client for the security team"
    ]
  },
  {
    id: "proj-mansion",
    title: "Civil Lines Estate Automation",
    subtitle: "Custom Multi-Sensor Intrusion Prevention",
    location: "Civil Lines, Jabalpur",
    category: "Smart Office & Estate Security",
    year: "2024",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "Secured a high-profile multi-wing executive estate. Programmed full sensor automation clusters linking glass detectors, outdoor motion beams, and local panic hardware buttons directly to centralized console units.",
    materials: ["mat-motion-sensors", "mat-cctv-dome", "mat-security-soft"],
    architectureHighlights: [
      "Strategically mounted 18 high-efficiency Zigbee motion alarms",
      "Assembled automated perimeter beam control lines with loud warnings",
      "Configured battery backups holding systems operational for 48 hours is power cuts",
      "Integrated smartphone software for localized wing arming control"
    ]
  },
  {
    id: "proj-industrial",
    title: "Adhartal Heavy Lathe Monitors",
    subtitle: "Thermal & Vibration Predictive Safeguard",
    location: "Adhartal, Jabalpur",
    category: "Industrial IoT",
    year: "2023",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "Pioneered mechanical monitoring solutions for factory press machinery. Built robust thermal indicators communicating live vibration and speed metrics to help predict component breakdown before damage strikes.",
    materials: ["mat-motion-sensors", "mat-tracking-engine", "mat-mounts"],
    architectureHighlights: [
      "Machined heavy cast zinc shock-proof component frames",
      "Calibrated temperature rise alerts running direct over-the-air sirens",
      "Trained localized factory crews on data monitoring interfaces",
      "Reduced engine breakdown incidents by more than 35% in first 12 months"
    ]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "step-1",
    stepNumber: "01",
    title: "Envision",
    description: "A comprehensive assessment to analyze your asset security risks, GPS fleet management needs, or computing requirements.",
    details: [
      "Interactive technical consultation at your site or our Vijaynagar showroom",
      "Defining vehicle counts, tracking points, blind spot hazards, or hardware needs",
      "Creating modular security architecture plans and live system demo drafts"
    ]
  },
  {
    id: "step-2",
    stepNumber: "02",
    title: "Engineer",
    description: "Our core tech team writes system configurations, plans cabling schedules, and maps sensor ranges.",
    details: [
      "Bespoke CAD designs for CCTV cameras placement and coverage angles",
      "SaaS dashboard environment setups with custom fleet hierarchy mappings",
      "Integrating reliable cloud tracking databases and testing localized triggers"
    ]
  },
  {
    id: "step-3",
    stepNumber: "03",
    title: "Assemble",
    description: "Certified hardware technicians program, configure, and rigorously bench-test every individual tracker and IP camera.",
    details: [
      "Pre-configuring IP addresses, updating terminal firmwares, and verifying storage",
      "Custom metal mounting bracket CNC pre-machining and outdoor weather sealing",
      "Extensive quality control checklist tests inside our dedicated Jabalpur lab"
    ]
  },
  {
    id: "step-4",
    stepNumber: "04",
    title: "Integrate",
    description: "Expert team executes on-vehicle trackers wiring and on-premises camera deployment with absolute care.",
    details: [
      "Precise hidden auto-wiring, vehicle console diagnostics, and ignition proof tests",
      "Seamless camera installation using robust anchors, fine angle adjustment",
      "Full hands-on training: explaining smartphone tracker apps, VMS software, and live dashboards"
    ]
  }
];
