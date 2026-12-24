import React, { useState, useEffect } from "react";
import profilePic from "./profile.jpg.jpeg";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  Globe,
  Lock,
  HeartHandshake,
  Printer,
  CheckCircle2,
} from "lucide-react";

const e = React.createElement;

const navItems = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Community",
  "Story",
  "Contact",
];

const aboutPoints = [
  "Active-active 3DC SAN & NAS replication with HyperMetro and HyperReplication",
  "End-to-end OceanProtect X8000 backup policies, SLAs, and NetWorker integration",
  "Clear HLD/LLD matrices, IP plans, Project Implementation Plans (PIP), and MOPs",
  "Research interest in wireless communications, sensor networks, and data science",
];

const stats = [
  { value: "3.44", label: "BSc CGPA (138 cr)" },
  { value: "7K", label: "Globe Followers" },
  { value: "500+", label: "Connections" },
  { value: "3", label: "Languages Spoken" },
];

const skillGroups = [
  {
    category: "Enterprise Storage & DR",
    items: [
      { name: "OceanStor Dorado 8000 V6 (SAN/NAS)", level: 92 },
      { name: "HyperMetro & HyperReplication (3DC)", level: 90 },
      { name: "OceanStor Pacific 9920 (S3/NFS/CIFS/HDFS)", level: 88 },
    ],
  },
  {
    category: "Backup & Protection",
    items: [
      { name: "OceanProtect X8000 & SmartKit", level: 90 },
      { name: "ProtectAgent (SUSE OS) & NetWorker", level: 85 },
      { name: "HLD / LLD, PIP & MOP Documentation", level: 92 },
    ],
  },
  {
    category: "Cloud & Virtualization",
    items: [
      { name: "Huawei Cloud Stack (HCIA-Cloud V5.5)", level: 84 },
      { name: "Distributed Storage Live Upgrades", level: 86 },
      { name: "Linux & Windows Administration", level: 84 },
    ],
  },
  {
    category: "Telecom & Networking",
    items: [
      { name: "TCP/IP, IPv4/IPv6, DNS, NAT, BMC/SAN", level: 88 },
      { name: "2G / 3G / 4G & Packet Core Architecture", level: 82 },
      { name: "Cisco Packet Tracer, Radar & DAS", level: 80 },
    ],
  },
  {
    category: "Programming & RF",
    items: [
      { name: "Python", level: 78 },
      { name: "MATLAB & HFSS (MIMO Antennas)", level: 80 },
      { name: "Arduino UNO (ATmega328P) & Sensors", level: 76 },
    ],
  },
];

const marqueeTools = [
  "OceanStor Dorado 8000 V6",
  "OceanStor Pacific 9920",
  "OceanProtect X8000",
  "HyperMetro",
  "HyperReplication",
  "3DC Design",
  "Huawei Cloud Stack",
  "SmartKit",
  "SUSE ProtectAgent",
  "S3 / NFS / CIFS / HDFS",
  "Python",
  "Linux",
  "MATLAB",
  "HFSS",
];

const featuredProjects = [
  {
    title: "FBR New Data Center 3DC Design & Deployment",
    date: "Sep 2026",
    summary:
      "Completed 3DC SAN & NAS architecture for critical database and file system workloads using OceanStor Dorado 8000 V6, HyperMetro, HyperReplication (DR/Star), and OceanProtect backup.",
    stack: ["Dorado 8000 V6", "HyperMetro", "HyperReplication", "OceanProtect"],
    href: "https://Globe.com",
  },
  {
    title: "Ooredoo OA IT Billing & Backup Project",
    date: "Aug 2025 – Dec 2025",
    summary:
      "Delivered LLD, PIP, IP planning, PR/DR replication, and PAT testing across OceanStor Pacific 9920 (S3, FTP, CIFS, NFS, HDFS) and cascaded OceanProtect X8000 appliances integrated with NetWorker.",
    stack: ["Pacific 9920", "OceanProtect X8000", "NetWorker", "PR/DR PAT"],
    href: "https://Globe.com",
  },
  {
    title: "RCA MOOV Backup Storage",
    date: "May 2025 – Oct 2025",
    summary:
      "Deployed and upgraded OceanProtect X8000 via SmartKit, authored deployment MOPs and CIFS/NFS guides, tuned control-plane networks, and rolled out ProtectAgent on SUSE OS.",
    stack: ["OceanProtect X8000", "SmartKit", "SUSE OS", "MOP / PIP"],
    href: "https://Globe.com",
  },
];

const archiveProjects = [
  {
    title: "Multi-Node Data Collection in Wireless Sensing Network (FYP)",
    stack: ["WSN", "Mobile Robots", "Cloud Relay"],
  },
  {
    title: "Two-Port CPW-Fed MIMO Antenna Replica",
    stack: ["HFSS", "Wideband", "High Isolation"],
  },
  {
    title: "IoT Fire-Extinguishing Surveillance Robot",
    stack: ["Arduino UNO", "DTMF", "Flame Sensor"],
  },
];

const timeline = [
  {
    period: "Apr 2025 – Present",
    title: "Data Center Infrastructure Engineer · People-Huawei",
    detail:
      "Islamabad, Pakistan — Designing and deploying HLD/LLD enterprise storage, 3DC DR, backup systems, and zero-downtime Huawei Cloud Stack distributed storage upgrades.",
    tags: ["OceanStor", "3DC SAN/NAS", "Huawei Cloud Stack"],
  },
  {
    period: "Jan 2026 & Jul 2025",
    title: "AskO3 Excellent Application Award & HCIA-Cloud Computing V5.5",
    detail:
      "Huawei — Third Prize & Certificate of Honor in the 2025 GDE & Ask03 Global Developer Challenge, plus HCIA-Cloud Computing V5.5 certification.",
    tags: ["Huawei", "Cloud Virtualization", "Global Award"],
  },
  {
    period: "Jun 2024 – Dec 2024",
    title: "Trainee Engineer · Hillcrest-Huawei",
    detail:
      "Islamabad, Pakistan — Packet-switching cloud core network team covering nationwide transmission, 2G/3G cellular architecture, and IEEE 802.11 WLAN.",
    tags: ["Packet Core", "2G/3G", "IEEE 802.11"],
  },
  {
    period: "Oct 2020 – Aug 2024",
    title: "BSc Telecommunication Engineering · UET Taxila",
    detail:
      "CGPA 3.44 / 4.00 (138 credits) — Thesis on multi-node wireless sensing networks for mobile robots. Completed Google IT Support Certificate (Jan 2024).",
    tags: ["CGPA 3.44", "RF & Networks", "Google IT Support"],
  },
  {
    period: "2022 – 2023",
    title: "Engineering Intern · Pakistan Civil Aviation Authority & PTCL",
    detail:
      "Islamabad, Pakistan — Airside Radar and Distributed Antenna Systems (Jul–Aug 2023) plus nationwide network monitoring and troubleshooting at PTCL (Aug–Sep 2022).",
    tags: ["Radar & DAS", "NOC Monitoring", "Security"],
  },
];

const storyChapters = [
  {
    year: "2019",
    title: "Merit Honor",
    text: "Awarded the Higher Secondary School Certificate of Honour (Oct 2019) for top academic performance.",
  },
  {
    year: "2021",
    title: "Full Scholarship",
    text: "Selected for the fully funded Ehsaas / Benazir Undergraduate Scholarship at UET Taxila.",
  },
  {
    year: "2024",
    title: "Telecom Graduate",
    text: "Graduated with a 3.44 CGPA in Telecommunication Engineering and joined Huawei's packet-core team.",
  },
  {
    year: "2025–26",
    title: "Enterprise Storage",
    text: "Delivered 3DC SAN/NAS and backup rollouts across FBR, Ooredoo, and RCA MOOV with zero live-network downtime.",
  },
];

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: "uzair173033@gmail.com",
    href: "mailto:uzair173033@gmail.com",
    external: false,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+49 177 8066596",
    href: "tel:+491778066596",
    external: false,
  },
  {
    icon: Globe,
    label: "LinkedIn",
    value: "7K followers · 500+ connections",
    href: "https://www.linkedin.com/in/chaudhary-muhammad-uzair-a918a9280/",
    external: true,
  },
  {
    icon: ArrowUpRight,
    label: "GitHub",
    value: "github.com/Chuzair329",
    href: "https://github.com/Chuzair329",
    external: true,
  },
];

const typedPhrases = [
  "3DC SAN/NAS & Disaster Recovery architectures",
  "Zero-downtime enterprise storage & cloud upgrades",
  "OceanStor Dorado, Pacific & OceanProtect systems",
  "Telecommunication networks & data science research",
];

export default function App() {
  const [openChapter, setOpenChapter] = useState("2019");
  const [showArchive, setShowArchive] = useState(false);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const onMove = (ev) => setCursor({ x: ev.clientX, y: ev.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const current = typedPhrases[phraseIdx];
    const speed = isDeleting ? 32 : 62;
    const timer = setTimeout(() => {
      if (!isDeleting && charIdx < current.length) {
        setCharIdx(charIdx + 1);
      } else if (!isDeleting && charIdx === current.length) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && charIdx > 0) {
        setCharIdx(charIdx - 1);
      } else {
        setIsDeleting(false);
        setPhraseIdx((phraseIdx + 1) % typedPhrases.length);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, phraseIdx]);

  return e(
    "div",
    {
      className:
        "relative min-h-screen overflow-x-hidden bg-[#05080A] text-slate-100 selection:bg-cyan-400 selection:text-slate-950",
    },
    e("div", {
      style: {
        transform: `translate3d(${cursor.x - 10}px, ${cursor.y - 10}px, 0)`,
      },
      className:
        "pointer-events-none fixed top-0 left-0 z-50 hidden h-5 w-5 rounded-full border border-cyan-400 bg-cyan-400/20 shadow-[0_0_16px_rgba(34,211,238,0.8)] transition-transform duration-75 ease-out md:block",
    }),
    e("div", {
      className:
        "aurora-blob pointer-events-none fixed -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-cyan-500/20 blur-[130px]",
    }),
    e("div", {
      className:
        "aurora-blob-delayed pointer-events-none fixed top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-emerald-500/15 blur-[140px]",
    }),
    e(
      "header",
      {
        className:
          "sticky top-0 z-40 border-b border-stone-200 bg-stone-50/90 backdrop-blur",
      },
      e(
        "div",
        {
          className:
            "mx-auto flex max-w-6xl items-center justify-between px-6 py-4",
        },
        e(
          "a",
          { href: "#", className: "font-semibold tracking-tight text-stone-900" },
          "Uzair",
          e("span", { className: "text-emerald-400" }, ".")
        ),
        e(
          "nav",
          { className: "hidden gap-6 text-sm text-stone-600 md:flex" },
          navItems.map((item) =>
            e(
              "a",
              {
                key: item,
                href: "#" + item.toLowerCase(),
                className: "transition hover:text-emerald-400",
              },
              item
            )
          )
        ),
        e(
          "div",
          { className: "flex items-center gap-3 print:hidden" },
          e(
            "button",
            {
              type: "button",
              onClick: () => window.print(),
              className:
                "inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-3.5 py-1.5 text-xs font-medium text-stone-800 transition hover:border-emerald-400",
            },
            e(Printer, { className: "h-3.5 w-3.5" }),
            " Resume"
          ),
          e(
            "a",
            {
              href: "#contact",
              className:
                "rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-800",
            },
            "Work with me"
          )
        )
      )
    ),
    e(
      "main",
      { className: "mx-auto max-w-6xl space-y-24 px-6 py-16" },
      e(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65 },
          className:
            "relative z-10 grid items-center gap-12 pt-6 md:grid-cols-[1.25fr_0.75fr]",
        },
        e(
          "div",
          { className: "space-y-6" },
          e(
            "div",
            {
              className:
                "inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/30 px-3.5 py-1 text-xs font-medium text-cyan-300",
            },
            e("span", { className: "h-2 w-2 rounded-full bg-cyan-400" }),
            "Design it, Deploy it!"
          ),
          e(
            "h1",
            {
              className:
                "text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl",
            },
            "Chaudhary",
            e("br"),
            e("span", { className: "text-cyan-400" }, "Uzair")
          ),
          e(
            "p",
            { className: "font-mono text-sm text-cyan-400 sm:text-base" },
            "> ",
            typedPhrases[phraseIdx].slice(0, charIdx),
            e("span", { className: "typing-caret" })
          ),
          e(
            "p",
            {
              className: "max-w-xl text-base leading-relaxed text-slate-300",
            },
            "Data Center Infrastructure Engineer at Huawei and Telecommunication Engineering graduate (UET Taxila). I design and commission resilient SAN/NAS, 3DC disaster recovery, and enterprise backup platforms that stay live."
          ),
          e(
            "div",
            { className: "flex flex-wrap gap-3 pt-1 print:hidden" },
            e(
              "a",
              {
                href: "#projects",
                className:
                  "inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.4)] transition hover:-translate-y-0.5 hover:bg-cyan-300",
              },
              "View work ",
              e(ArrowUpRight, { className: "h-4 w-4" })
            ),
            e(
              "button",
              {
                type: "button",
                onClick: () => window.print(),
                className:
                  "rounded-full border border-slate-700 bg-slate-900/60 px-6 py-2.5 text-sm font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-cyan-400",
              },
              "Resume"
            )
          )
        ),
        e(
          "div",
          { className: "relative mx-auto flex items-center justify-center" },
          e(
            motion.div,
            {
              animate: { y: [0, -10, 0] },
              transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
              className:
                "relative h-64 w-64 rounded-full border-2 border-cyan-400/80 p-2 shadow-[0_0_50px_rgba(34,211,238,0.35)] sm:h-72 sm:w-72",
            },
            e("img", {
              src: profilePic,
              alt: "Chaudhary Muhammad Uzair",
              className: "h-full w-full rounded-full object-cover",
            })
          ),
          e(
            "div",
            {
              className:
                "absolute -top-2 -left-4 rounded-xl border border-slate-800 bg-[#0B1015]/90 px-3.5 py-2 backdrop-blur",
            },
            e("p", { className: "text-sm font-bold text-white" }, "3+"),
            e(
              "p",
              { className: "text-[10px] tracking-wider text-slate-400 uppercase" },
              "SHIPPED"
            )
          ),
          e(
            "div",
            {
              className:
                "absolute -bottom-3 -left-2 rounded-xl border border-slate-800 bg-[#0B1015]/90 px-3.5 py-2 backdrop-blur",
            },
            e("p", { className: "text-sm font-bold text-white" }, "3DC × Cloud"),
            e(
              "p",
              { className: "text-[10px] tracking-wider text-slate-400 uppercase" },
              "INFRA"
            )
          ),
          e(
            "div",
            {
              className:
                "absolute right-0 bottom-6 rounded-xl border border-slate-800 bg-[#0B1015]/90 px-3.5 py-2 backdrop-blur",
            },
            e("p", { className: "text-sm font-bold text-white" }, "Zero"),
            e(
              "p",
              { className: "text-[10px] tracking-wider text-slate-400 uppercase" },
              "DOWNTIME"
            )
          )
        )
      ),
      e(
        "section",
        {
          id: "about",
          className: "scroll-mt-24 space-y-8 border-t border-stone-200 pt-16",
        },
        e(
          "div",
          { className: "flex flex-wrap items-end justify-between gap-4" },
          e(
            "h2",
            { className: "text-3xl font-bold text-stone-900" },
            "Architect it. Ship it."
          ),
          e(
            "p",
            { className: "text-sm text-stone-500" },
            "Rawalpindi / Islamabad · Urdu, Punjabi & English"
          )
        ),
        e(
          "ul",
          { className: "grid gap-3 text-sm text-stone-600 sm:grid-cols-2" },
          aboutPoints.map((point) =>
            e(
              "li",
              {
                key: point,
                className:
                  "portfolio-card flex items-start gap-2.5 rounded-xl border border-stone-200 bg-white p-4",
              },
              e(CheckCircle2, {
                className: "mt-0.5 h-4 w-4 shrink-0 text-emerald-400",
              }),
              e("span", null, point)
            )
          )
        ),
        e(
          "div",
          { className: "grid grid-cols-2 gap-4 sm:grid-cols-4" },
          stats.map((stat) =>
            e(
              "div",
              {
                key: stat.label,
                className:
                  "portfolio-card rounded-xl border border-stone-200 bg-white p-4 text-center",
              },
              e(
                "p",
                { className: "text-2xl font-bold text-emerald-400" },
                stat.value
              ),
              e("p", { className: "text-xs text-stone-500" }, stat.label)
            )
          )
        )
      ),
      e(
        "section",
        {
          id: "skills",
          className: "scroll-mt-24 space-y-8 border-t border-stone-200 pt-16",
        },
        e("h2", { className: "text-3xl font-bold text-stone-900" }, "The Stack"),
        e(
          "div",
          { className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3" },
          skillGroups.map((group) =>
            e(
              "div",
              {
                key: group.category,
                className:
                  "portfolio-card space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs",
              },
              e(
                "h3",
                { className: "text-sm font-semibold text-emerald-400" },
                group.category
              ),
              group.items.map((skill) =>
                e(
                  "div",
                  { key: skill.name, className: "space-y-1" },
                  e(
                    "div",
                    { className: "flex justify-between text-xs text-stone-600" },
                    e("span", null, skill.name),
                    e("span", null, skill.level + "%")
                  ),
                  e(
                    "div",
                    {
                      className:
                        "h-1.5 overflow-hidden rounded-full bg-stone-100",
                    },
                    e(motion.div, {
                      initial: { width: 0 },
                      whileInView: { width: skill.level + "%" },
                      viewport: { once: true },
                      transition: { duration: 0.7 },
                      className: "h-full rounded-full bg-emerald-400",
                    })
                  )
                )
              )
            )
          )
        ),
        e(
          "div",
          { className: "marquee-wrap overflow-hidden border-y border-stone-200 py-3" },
          e(
            "div",
            {
              className:
                "marquee-track gap-8 text-sm font-medium text-stone-500",
            },
            marqueeTools.concat(marqueeTools).map((tool, i) =>
              e(
                "span",
                { key: tool + "-" + i, className: "whitespace-nowrap" },
                tool + " ",
                e("span", { className: "ml-6 text-emerald-400" }, "✦")
              )
            )
          )
        )
      ),
      e(
        "section",
        {
          id: "projects",
          className: "scroll-mt-24 space-y-8 border-t border-stone-200 pt-16",
        },
        e(
          "div",
          { className: "flex flex-wrap items-center justify-between gap-4" },
          e(
            "h2",
            { className: "text-3xl font-bold text-stone-900" },
            "Deployments & Builds"
          ),
          e(
            "button",
            {
              type: "button",
              onClick: () => setShowArchive((v) => !v),
              className:
                "text-xs font-medium text-emerald-400 hover:underline print:hidden",
            },
            showArchive
              ? "Hide university projects"
              : "Show 3 university projects"
          )
        ),
        e(
          "div",
          { className: "grid gap-6 md:grid-cols-3" },
          featuredProjects.map((project) =>
            e(
              "article",
              {
                key: project.title,
                className:
                  "portfolio-card flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-xs",
              },
              e(
                "div",
                { className: "space-y-3" },
                e(
                  "div",
                  { className: "flex items-center justify-between text-xs" },
                  e(
                    "span",
                    {
                      className:
                        "rounded-full bg-emerald-400/15 px-2.5 py-0.5 font-medium text-emerald-800",
                    },
                    "Featured"
                  ),
                  e("span", { className: "text-stone-500" }, project.date)
                ),
                e(
                  "h3",
                  { className: "text-lg font-semibold text-stone-900" },
                  project.title
                ),
                e(
                  "p",
                  { className: "text-sm leading-relaxed text-stone-600" },
                  project.summary
                )
              ),
              e(
                "div",
                { className: "mt-5 space-y-4" },
                e(
                  "div",
                  { className: "flex flex-wrap gap-1.5" },
                  project.stack.map((tag) =>
                    e(
                      "span",
                      {
                        key: tag,
                        className:
                          "rounded-md bg-stone-100 px-2 py-0.5 text-xs text-stone-600",
                      },
                      tag
                    )
                  )
                ),
                e(
                  "a",
                  {
                    href: project.href,
                    target: "_blank",
                    rel: "noreferrer",
                    className:
                      "inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:underline",
                  },
                  "View on Globe ",
                  e(ArrowUpRight, { className: "h-3.5 w-3.5" })
                )
              )
            )
          )
        ),
        showArchive
          ? e(
              "div",
              { className: "grid gap-4 md:grid-cols-3" },
              archiveProjects.map((item) =>
                e(
                  "div",
                  {
                    key: item.title,
                    className:
                      "portfolio-card rounded-xl border border-stone-200 bg-white/70 p-4",
                  },
                  e(
                    "p",
                    { className: "text-sm font-medium text-stone-900" },
                    item.title
                  ),
                  e(
                    "p",
                    { className: "mt-2 text-xs text-stone-500" },
                    item.stack.join(" · ")
                  )
                )
              )
            )
          : null
      ),
      e(
        "section",
        {
          id: "experience",
          className: "scroll-mt-24 space-y-8 border-t border-stone-200 pt-16",
        },
        e(
          "h2",
          { className: "text-3xl font-bold text-stone-900" },
          "Where I've Been"
        ),
        e(
          "div",
          { className: "space-y-4" },
          timeline.map((entry) =>
            e(
              "div",
              {
                key: entry.title,
                className:
                  "portfolio-card rounded-2xl border border-stone-200 bg-white p-5",
              },
              e(
                "p",
                { className: "text-xs font-medium text-emerald-400" },
                entry.period
              ),
              e(
                "h3",
                { className: "mt-1 text-lg font-semibold text-stone-900" },
                entry.title
              ),
              e(
                "p",
                { className: "mt-2 text-sm text-stone-600" },
                entry.detail
              ),
              e(
                "div",
                { className: "mt-3 flex flex-wrap gap-2" },
                entry.tags.map((tag) =>
                  e(
                    "span",
                    {
                      key: tag,
                      className:
                        "rounded-full border border-stone-300 px-2.5 py-0.5 text-xs text-stone-600",
                    },
                    tag
                  )
                )
              )
            )
          )
        )
      ),
      e(
        "section",
        {
          id: "community",
          className: "scroll-mt-24 space-y-6 border-t border-stone-200 pt-16",
        },
        e(
          "h2",
          { className: "text-3xl font-bold text-stone-900" },
          "Beyond the Rack"
        ),
        e(
          "div",
          { className: "grid gap-6 md:grid-cols-3" },
          e(
            "div",
            {
              className:
                "portfolio-card rounded-2xl border border-stone-200 bg-white p-6 shadow-xs md:col-span-2",
            },
            e(
              "div",
              { className: "flex items-center gap-2 text-emerald-400" },
              e(HeartHandshake, { className: "h-5 w-5" }),
              e(
                "span",
                {
                  className:
                    "text-xs font-semibold uppercase tracking-wider",
                },
                "Oct 2022 – Apr 2023 · Volunteering"
              )
            ),
            e(
              "h3",
              { className: "mt-2 text-xl font-semibold text-stone-900" },
              "Blood Donation & Collection Coordinator"
            ),
            e(
              "p",
              { className: "mt-2 text-sm leading-relaxed text-stone-600" },
              "Coordinated donor drives, managed blood collection, and helped deliver units on time to underprivileged patients unable to access blood through standard hospital channels. Outside work: cycling, reading magazines, and gym training."
            )
          ),
          e(
            "div",
            { className: "grid gap-3" },
            e(
              "div",
              {
                className:
                  "portfolio-card rounded-xl border border-stone-200 bg-white p-4",
              },
              e(
                "p",
                { className: "text-xl font-bold text-emerald-400" },
                "6 mos"
              ),
              e(
                "p",
                { className: "text-xs text-stone-500" },
                "Blood drive coordination"
              )
            ),
            e(
              "div",
              {
                className:
                  "portfolio-card rounded-xl border border-stone-200 bg-white p-4",
              },
              e("p", { className: "text-xl font-bold text-emerald-400" }, "2"),
              e(
                "p",
                { className: "text-xs text-stone-500" },
                "Globe recommendations"
              )
            )
          )
        )
      ),
      e(
        "section",
        {
          id: "story",
          className: "scroll-mt-24 space-y-6 border-t border-stone-200 pt-16",
        },
        e(
          "h2",
          { className: "text-3xl font-bold text-stone-900" },
          "The Full Picture"
        ),
        e(
          "div",
          { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-5" },
          storyChapters.map((ch) => {
            const isOpen = openChapter === ch.year;
            return e(
              "button",
              {
                key: ch.year,
                type: "button",
                onClick: () => setOpenChapter(isOpen ? null : ch.year),
                className:
                  "portfolio-card rounded-2xl border border-stone-200 bg-white p-5 text-left shadow-xs transition hover:border-emerald-400",
              },
              e(
                "p",
                { className: "text-xs font-semibold text-emerald-400" },
                ch.year
              ),
              e("h3", { className: "mt-1 font-semibold text-stone-900" }, ch.title),
              e(
                "p",
                { className: "mt-2 text-xs leading-relaxed text-stone-600" },
                isOpen ? ch.text : "Tap to reveal milestone"
              )
            );
          }),
          e(
            "div",
            {
              className:
                "flex flex-col justify-between rounded-2xl border border-dashed border-stone-300 bg-white/50 p-5 text-stone-500",
            },
            e(Lock, { className: "h-4 w-4 text-emerald-400" }),
            e(
              "div",
              null,
              e(
                "p",
                { className: "mt-4 text-sm font-semibold text-stone-800" },
                "Chapter Loading..."
              ),
              e(
                "p",
                { className: "mt-1 text-xs" },
                "Communications & Data Science research"
              )
            )
          )
        )
      ),
      e(
        "section",
        {
          id: "contact",
          className: "scroll-mt-24 space-y-6 border-t border-stone-200 pt-16",
        },
        e(
          "div",
          { className: "space-y-2" },
          e("h2", { className: "text-3xl font-bold text-stone-900" }, "Say Hello"),
          e(
            "p",
            { className: "text-sm text-stone-500" },
            "Open to data center infrastructure, enterprise storage, and research collaborations."
          )
        ),
        e(
          "div",
          { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4" },
          contactCards.map((card) =>
            e(
              "a",
              {
                key: card.label,
                href: card.href,
                target: card.external ? "_blank" : undefined,
                rel: card.external ? "noreferrer" : undefined,
                className:
                  "portfolio-card rounded-2xl border border-stone-200 bg-white p-5 shadow-xs hover:border-emerald-400",
              },
              e(card.icon, { className: "h-5 w-5 text-emerald-400" }),
              e(
                "p",
                { className: "mt-3 text-sm font-semibold text-stone-900" },
                card.label
              ),
              e(
                "p",
                { className: "mt-1 truncate text-xs text-stone-500" },
                card.value
              )
            )
          )
        ),
        e(
          "footer",
          {
            className:
              "flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-8 text-xs text-slate-500",
          },
          e("p", null, "© 2026 Chaudhary Muhammad Uzair"),
          e(
            "div",
            { className: "flex gap-4" },
            e(
              "a",
              { href: "#contact", className: "hover:text-stone-600" },
              "Impressum"
            ),
            e(
              "a",
              { href: "#contact", className: "hover:text-stone-600" },
              "Datenschutzerklärung"
            )
          )
        )
      )
    )
  );
}
