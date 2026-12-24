import React, { useState, useEffect } from "react";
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
import profilePic from "./profile.jpg.jpeg";

const e = React.createElement;
const LINKEDIN = "https://www.linkedin.com/in/chaudhary-muhammad-uzair-a918a9280/";
const GITHUB = "https://github.com/Chuzair329";

const navItems = ["About", "Skills", "Projects", "Experience", "Community", "Story", "Contact"];
const typedPhrases = [
  "3DC SAN & NAS Disaster Recovery",
  "Zero-Downtime Storage & Cloud Upgrades",
  "OceanStor Dorado, Pacific & OceanProtect",
  "Telecom Networks & Data Science Research",
];
const aboutPoints = [
  "Active-active 3DC SAN & NAS replication with HyperMetro and HyperReplication",
  "End-to-end OceanProtect X8000 backup policies, SLAs, and NetWorker integration",
  "Clear HLD/LLD matrices, IP plans, Project Implementation Plans (PIP), and MOPs",
  "Research interest in wireless communications, sensor networks, and data science",
];
const stats = [
  { value: "3.44", label: "BSc CGPA (138 cr)" },
  { value: "7K", label: "LinkedIn Followers" },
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
      "3DC SAN & NAS architecture for critical database and file workloads using Dorado 8000 V6, HyperMetro, HyperReplication, and OceanProtect.",
    stack: ["Dorado 8000 V6", "HyperMetro", "HyperReplication", "OceanProtect"],
    href: LINKEDIN,
  },
  {
    title: "Ooredoo OA IT Billing & Backup Project",
    date: "Aug 2025 – Dec 2025",
    summary:
      "LLD, PIP, IP planning, PR/DR replication, and PAT testing across Pacific 9920 (S3/NFS/CIFS/HDFS) and cascaded OceanProtect X8000 appliances.",
    stack: ["Pacific 9920", "OceanProtect X8000", "NetWorker", "PR/DR PAT"],
    href: LINKEDIN,
  },
  {
    title: "RCA MOOV Backup Storage",
    date: "May 2025 – Oct 2025",
    summary:
      "Deployed and upgraded OceanProtect X8000 via SmartKit, authored MOPs and CIFS/NFS guides, and rolled out ProtectAgent on SUSE OS.",
    stack: ["OceanProtect X8000", "SmartKit", "SUSE OS", "MOP / PIP"],
    href: LINKEDIN,
  },
];
const archiveProjects = [
  { title: "Multi-Node Data Collection in Wireless Sensing Network (FYP)", stack: ["WSN", "Mobile Robots", "Cloud Relay"] },
  { title: "Two-Port CPW-Fed MIMO Antenna Replica", stack: ["HFSS", "Wideband", "High Isolation"] },
  { title: "IoT Fire-Extinguishing Surveillance Robot", stack: ["Arduino UNO", "DTMF", "Flame Sensor"] },
];
const timeline = [
  {
    period: "Apr 2025 – Present",
    title: "Data Center Infrastructure Engineer · People-Huawei",
    detail: "Designing and deploying HLD/LLD enterprise storage, 3DC DR, backup systems, and zero-downtime Huawei Cloud Stack upgrades.",
    tags: ["OceanStor", "3DC SAN/NAS", "Huawei Cloud Stack"],
  },
  {
    period: "Jan 2026 & Jul 2025",
    title: "AskO3 Award & HCIA-Cloud Computing V5.5",
    detail: "Third Prize in the 2025 GDE & Ask03 Global Developer Challenge plus HCIA-Cloud Computing V5.5 certification.",
    tags: ["Huawei", "Cloud Virtualization", "Global Award"],
  },
  {
    period: "Jun 2024 – Dec 2024",
    title: "Trainee Engineer · Hillcrest-Huawei",
    detail: "Packet-switching cloud core network team covering nationwide transmission, 2G/3G architecture, and IEEE 802.11 WLAN.",
    tags: ["Packet Core", "2G/3G", "IEEE 802.11"],
  },
  {
    period: "Oct 2020 – Aug 2024",
    title: "BSc Telecommunication Engineering · UET Taxila",
    detail: "CGPA 3.44 / 4.00 (138 credits) — Thesis on multi-node wireless sensing networks for mobile robots.",
    tags: ["CGPA 3.44", "RF & Networks", "Google IT Support"],
  },
  {
    period: "2022 – 2023",
    title: "Engineering Intern · PCAA & PTCL",
    detail: "Airside Radar and Distributed Antenna Systems at Civil Aviation Authority plus network monitoring at PTCL.",
    tags: ["Radar & DAS", "NOC Monitoring", "Security"],
  },
];
const storyChapters = [
  { year: "2019", title: "Merit Honor", text: "Awarded the Higher Secondary School Certificate of Honour for top academic performance." },
  { year: "2021", title: "Full Scholarship", text: "Selected for the fully funded undergraduate scholarship at UET Taxila." },
  { year: "2024", title: "Telecom Graduate", text: "Graduated with a 3.44 CGPA in Telecommunication Engineering and joined Huawei." },
  { year: "2025–26", title: "Enterprise Storage", text: "Delivered 3DC SAN/NAS and backup rollouts across FBR, Ooredoo, and RCA MOOV." },
];
const contactCards = [
  { icon: Mail, label: "Email", value: "uzair173033@gmail.com", href: "mailto:uzair173033@gmail.com" },
  { icon: Phone, label: "Phone", value: "+49 177 8066596", href: "tel:+491778066596" },
  { icon: Globe, label: "LinkedIn", value: "7K followers · 500+ connections", href: LINKEDIN, external: true },
  { icon: ArrowUpRight, label: "GitHub", value: "github.com/Chuzair329", href: GITHUB, external: true },
];

function RackBackground() {
  const columns = [0, 1, 2, 3, 4, 5];
  const leds = [12, 26, 42, 58, 72, 86];

  return e(
    "div",
    {
      "aria-hidden": "true",
      className:
        "rack-grid-bg pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white",
    },
    e(
      "div",
      { className: "mx-auto grid h-full max-w-7xl grid-cols-6 gap-6 px-6 opacity-45" },
      columns.map((col) =>
        e(
          "div",
          {
            key: col,
            className:
              "relative h-full border-x border-slate-200/70 bg-gradient-to-b from-slate-50/40 via-transparent to-emerald-50/30",
          },
          leds.map((top, i) =>
            e("span", {
              key: i,
              style: {
                top: `${(top + col * 7) % 92}%`,
                animationDelay: `${(col * 0.4 + i * 0.35).toFixed(2)}s`,
              },
              className:
                "rack-led absolute right-2 h-1.5 w-1.5 rounded-full bg-emerald-500/70 shadow-[0_0_6px_rgba(16,185,129,0.6)]",
            })
          )
        )
      )
    ),
    e("div", {
      className:
        "rack-scan pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent",
    })
  );
}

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
    let pauseTimer;
    const delay = !isDeleting && charIdx === current.length ? 1400 : isDeleting ? 32 : 62;
    const timer = setTimeout(() => {
      if (!isDeleting && charIdx < current.length) {
        setCharIdx(charIdx + 1);
      } else if (!isDeleting && charIdx === current.length) {
        pauseTimer = setTimeout(() => setIsDeleting(true), 0);
      } else if (isDeleting && charIdx > 0) {
        setCharIdx(charIdx - 1);
      } else {
        setIsDeleting(false);
        setPhraseIdx((phraseIdx + 1) % typedPhrases.length);
      }
    }, delay);
    return () => {
      clearTimeout(timer);
      clearTimeout(pauseTimer);
    };
  }, [charIdx, isDeleting, phraseIdx]);

  return e(
    "div",
    { className: "relative min-h-screen overflow-x-hidden bg-white text-slate-900 selection:bg-emerald-600 selection:text-white" },
    e(RackBackground),
    e("div", {
      style: { transform: `translate3d(${cursor.x - 10}px, ${cursor.y - 10}px, 0)` },
      className:
        "pointer-events-none fixed top-0 left-0 z-50 hidden h-5 w-5 rounded-full border border-emerald-600 bg-emerald-500/15 shadow-[0_0_14px_rgba(5,150,105,0.45)] transition-transform duration-75 ease-out md:block",
    }),
    e("div", { className: "aurora-blob pointer-events-none fixed -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-emerald-300/20 blur-[130px]" }),
    e("div", { className: "aurora-blob-delayed pointer-events-none fixed top-1/3 -right-32 h-[440px] w-[440px] rounded-full bg-teal-300/20 blur-[140px]" }),
    e(
      "header",
      { className: "sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur" },
      e(
        "div",
        { className: "mx-auto flex max-w-6xl items-center justify-between px-6 py-4" },
        e("a", { href: "#", className: "font-semibold tracking-tight text-slate-900" }, "Uzair", e("span", { className: "text-emerald-600" }, ".")),
        e(
          "nav",
          { className: "hidden gap-6 text-sm text-slate-600 md:flex" },
          navItems.map((item) => e("a", { key: item, href: "#" + item.toLowerCase(), className: "transition hover:text-emerald-600" }, item))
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
                "inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3.5 py-1.5 text-xs font-medium text-slate-800 transition hover:border-emerald-600",
            },
            e(Printer, { className: "h-3.5 w-3.5" }),
            " Resume"
          ),
          e(
            "a",
            {
              href: "#contact",
              className: "rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700",
            },
            "Work with me"
          )
        )
      )
    ),
    e(
      "main",
      { className: "relative z-10 mx-auto max-w-6xl space-y-24 px-6 py-16" },
      e(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65 },
          className: "grid items-center gap-12 pt-4 md:grid-cols-[1.25fr_0.75fr]",
        },
        e(
          "div",
          { className: "space-y-6" },
          e(
            "div",
            { className: "inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-medium text-emerald-700" },
            e("span", { className: "h-2 w-2 rounded-full bg-emerald-600" }),
            "Plan it, Design It, and Deploy It."
          ),
          e(
            "h1",
            { className: "text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-6xl" },
            "Chaudhary Muhammad",
            e("br"),
            e("span", { className: "text-emerald-600" }, "Uzair")
          ),
          e("p", { className: "font-mono text-sm text-emerald-700 sm:text-base" }, "> ", typedPhrases[phraseIdx].slice(0, charIdx), e("span", { className: "typing-caret" })),
          e(
            "p",
            { className: "max-w-xl text-base leading-relaxed text-slate-600" },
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
                  "inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-700",
              },
              "View work ",
              e(ArrowUpRight, { className: "h-4 w-4" })
            ),
            e(
              "a",
              {
                href: LINKEDIN,
                target: "_blank",
                rel: "noopener noreferrer",
                className:
                  "inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-emerald-600",
              },
              "LinkedIn ",
              e(ArrowUpRight, { className: "h-3.5 w-3.5 text-emerald-600" })
            ),
            e(
              "button",
              {
                type: "button",
                onClick: () => window.print(),
                className:
                  "rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-emerald-600",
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
              transition: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
              className: "relative h-64 w-64 rounded-full border-2 border-emerald-600/80 bg-white p-2 shadow-lg sm:h-72 sm:w-72",
            },
            e("img", { src: profilePic, alt: "Chaudhary Muhammad Uzair", className: "h-full w-full rounded-full object-cover" })
          ),
          e(
            "div",
            { className: "absolute -bottom-3 -left-2 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur" },
            e("p", { className: "text-sm font-bold text-slate-900" }, "3DC × Cloud"),
            e("p", { className: "text-[10px] tracking-wider text-slate-500 uppercase" }, "INFRA")
          ),
          e(
            "div",
            { className: "absolute right-0 bottom-6 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur" },
            e("p", { className: "text-sm font-bold text-slate-900" }, "Zero"),
            e("p", { className: "text-[10px] tracking-wider text-slate-500 uppercase" }, "DOWNTIME")
          )
        )
      ),
      e(
        "div",
        { id: "about", className: "scroll-mt-24 space-y-8 border-t border-slate-200 pt-16" },
        e(
          "div",
          { className: "flex flex-wrap items-end justify-between gap-4" },
          e("h2", { className: "text-3xl font-bold text-slate-900" }, "Architect it. Ship it."),
          e("p", { className: "text-sm text-slate-500" }, "Bremen / Rawalpindi · Urdu, Punjabi & English")
        ),
        e(
          "ul",
          { className: "grid gap-3 text-sm text-slate-600 sm:grid-cols-2" },
          aboutPoints.map((pt) =>
            e(
              "li",
              { key: pt, className: "portfolio-card flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4" },
              e(CheckCircle2, { className: "mt-0.5 h-4 w-4 shrink-0 text-emerald-600" }),
              e("span", null, pt)
            )
          )
        ),
        e(
          "div",
          { className: "grid grid-cols-2 gap-4 sm:grid-cols-4" },
          stats.map((s) =>
            e(
              "div",
              { key: s.label, className: "portfolio-card rounded-xl border border-slate-200 bg-white p-4 text-center" },
              e("p", { className: "text-2xl font-bold text-emerald-600" }, s.value),
              e("p", { className: "text-xs text-slate-500" }, s.label)
            )
          )
        )
      ),
      e(
        "div",
        { id: "skills", className: "scroll-mt-24 space-y-8 border-t border-slate-200 pt-16" },
        e("h2", { className: "text-3xl font-bold text-slate-900" }, "The Stack"),
        e(
          "div",
          { className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3" },
          skillGroups.map((g) =>
            e(
              "div",
              { key: g.category, className: "portfolio-card space-y-4 rounded-2xl border border-slate-200 bg-white p-5" },
              e("h3", { className: "text-sm font-semibold text-emerald-600" }, g.category),
              g.items.map((sk) =>
                e(
                  "div",
                  { key: sk.name, className: "space-y-1" },
                  e("div", { className: "flex justify-between text-xs text-slate-600" }, e("span", null, sk.name), e("span", null, sk.level + "%")),
                  e(
                    "div",
                    { className: "h-1.5 overflow-hidden rounded-full bg-slate-100" },
                    e(motion.div, {
                      initial: { width: 0 },
                      whileInView: { width: sk.level + "%" },
                      viewport: { once: true },
                      transition: { duration: 0.7 },
                      className: "h-full rounded-full bg-emerald-600",
                    })
                  )
                )
              )
            )
          )
        ),
        e(
          "div",
          { className: "overflow-hidden border-y border-slate-200 py-3" },
          e(
            "div",
            { className: "animate-marquee gap-8 text-sm font-medium text-slate-500" },
            marqueeTools.concat(marqueeTools).map((t, i) =>
              e("span", { key: t + "-" + i, className: "whitespace-nowrap" }, t + " ", e("span", { className: "ml-6 text-emerald-600" }, "✦"))
            )
          )
        )
      ),
      e(
        "div",
        { id: "projects", className: "scroll-mt-24 space-y-8 border-t border-slate-200 pt-16" },
        e(
          "div",
          { className: "flex flex-wrap items-center justify-between gap-4" },
          e("h2", { className: "text-3xl font-bold text-slate-900" }, "Deployments & Builds"),
          e(
            "button",
            {
              type: "button",
              onClick: () => setShowArchive((v) => !v),
              className: "text-xs font-medium text-emerald-600 hover:underline print:hidden",
            },
            showArchive ? "Hide university projects" : "Show 3 university projects"
          )
        ),
        e(
          "div",
          { className: "grid gap-6 md:grid-cols-3" },
          featuredProjects.map((p) =>
            e(
              "article",
              { key: p.title, className: "portfolio-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6" },
              e(
                "div",
                { className: "space-y-3" },
                e(
                  "div",
                  { className: "flex items-center justify-between text-xs" },
                  e("span", { className: "rounded-full bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-700" }, "Featured"),
                  e("span", { className: "text-slate-500" }, p.date)
                ),
                e("h3", { className: "text-lg font-semibold text-slate-900" }, p.title),
                e("p", { className: "text-sm leading-relaxed text-slate-600" }, p.summary)
              ),
              e(
                "div",
                { className: "mt-5 space-y-4" },
                e(
                  "div",
                  { className: "flex flex-wrap gap-1.5" },
                  p.stack.map((tag) => e("span", { key: tag, className: "rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700" }, tag))
                ),
                e(
                  "a",
                  { href: p.href, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:underline" },
                  "View on LinkedIn ",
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
              archiveProjects.map((a) =>
                e(
                  "div",
                  { key: a.title, className: "rounded-xl border border-slate-200 bg-slate-50 p-4" },
                  e("p", { className: "text-sm font-medium text-slate-900" }, a.title),
                  e("p", { className: "mt-2 text-xs text-slate-500" }, a.stack.join(" · "))
                )
              )
            )
          : null
      ),
      e(
        "div",
        { id: "experience", className: "scroll-mt-24 space-y-8 border-t border-slate-200 pt-16" },
        e("h2", { className: "text-3xl font-bold text-slate-900" }, "Where I've Been"),
        e(
          "div",
          { className: "space-y-4" },
          timeline.map((item) =>
            e(
              "div",
              { key: item.title, className: "portfolio-card rounded-2xl border border-slate-200 bg-white p-5" },
              e("p", { className: "text-xs font-medium text-emerald-600" }, item.period),
              e("h3", { className: "mt-1 text-lg font-semibold text-slate-900" }, item.title),
              e("p", { className: "mt-2 text-sm text-slate-600" }, item.detail),
              e(
                "div",
                { className: "mt-3 flex flex-wrap gap-2" },
                item.tags.map((t) => e("span", { key: t, className: "rounded-full border border-slate-300 px-2.5 py-0.5 text-xs text-slate-600" }, t))
              )
            )
          )
        )
      ),
      e(
        "div",
        { id: "community", className: "scroll-mt-24 space-y-6 border-t border-slate-200 pt-16" },
        e("h2", { className: "text-3xl font-bold text-slate-900" }, "Beyond the Rack"),
        e(
          "div",
          { className: "grid gap-6 md:grid-cols-3" },
          e(
            "div",
            { className: "portfolio-card rounded-2xl border border-slate-200 bg-white p-6 md:col-span-2" },
            e(
              "div",
              { className: "flex items-center gap-2 text-emerald-600" },
              e(HeartHandshake, { className: "h-5 w-5" }),
              e("span", { className: "text-xs font-semibold uppercase tracking-wider" }, "Oct 2022 – Apr 2023 · Volunteering")
            ),
            e("h3", { className: "mt-2 text-xl font-semibold text-slate-900" }, "Blood Donation & Collection Coordinator"),
            e(
              "p",
              { className: "mt-2 text-sm leading-relaxed text-slate-600" },
              "Coordinated donor drives, managed blood collection, and helped deliver units on time to underprivileged patients unable to access blood through standard hospital channels."
            )
          ),
          e(
            "div",
            { className: "grid gap-3" },
            e("div", { className: "portfolio-card rounded-xl border border-slate-200 bg-white p-4" }, e("p", { className: "text-xl font-bold text-emerald-600" }, "6 mos"), e("p", { className: "text-xs text-slate-500" }, "Blood drive coordination")),
            e("div", { className: "portfolio-card rounded-xl border border-slate-200 bg-white p-4" }, e("p", { className: "text-xl font-bold text-emerald-600" }, "2"), e("p", { className: "text-xs text-slate-500" }, "LinkedIn recommendations"))
          )
        )
      ),
      e(
        "div",
        { id: "story", className: "scroll-mt-24 space-y-6 border-t border-slate-200 pt-16" },
        e("h2", { className: "text-3xl font-bold text-slate-900" }, "The Full Picture"),
        e(
          "div",
          { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-5" },
          storyChapters.map((ch) =>
            e(
              "button",
              {
                key: ch.year,
                type: "button",
                onClick: () => setOpenChapter(openChapter === ch.year ? null : ch.year),
                className: "portfolio-card rounded-2xl border border-slate-200 bg-white p-5 text-left",
              },
              e("p", { className: "text-xs font-semibold text-emerald-600" }, ch.year),
              e("h3", { className: "mt-1 font-semibold text-slate-900" }, ch.title),
              e("p", { className: "mt-2 text-xs leading-relaxed text-slate-600" }, openChapter === ch.year ? ch.text : "Tap to reveal milestone")
            )
          ),
          e(
            "div",
            { className: "flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-slate-500" },
            e(Lock, { className: "h-4 w-4 text-emerald-600" }),
            e("div", null, e("p", { className: "mt-4 text-sm font-semibold text-slate-800" }, "Chapter Loading..."), e("p", { className: "mt-1 text-xs" }, "Communications & Data Science"))
          )
        )
      ),
      e(
        "div",
        { id: "contact", className: "scroll-mt-24 space-y-6 border-t border-slate-200 pt-16" },
        e(
          "div",
          { className: "space-y-2" },
          e("h2", { className: "text-3xl font-bold text-slate-900" }, "Say Hello"),
          e("p", { className: "text-sm text-slate-500" }, "Open to data center infrastructure, enterprise storage, and research collaborations.")
        ),
        e(
          "div",
          { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4" },
          contactCards.map((c) =>
            e(
              "a",
              {
                key: c.label,
                href: c.href,
                target: c.external ? "_blank" : undefined,
                rel: c.external ? "noopener noreferrer" : undefined,
                className: "portfolio-card rounded-2xl border border-slate-200 bg-white p-5",
              },
              e(c.icon, { className: "h-5 w-5 text-emerald-600" }),
              e("p", { className: "mt-3 text-sm font-semibold text-slate-900" }, c.label),
              e("p", { className: "mt-1 truncate text-xs text-slate-500" }, c.value)
            )
          )
        ),
        e(
          "footer",
          { className: "flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-8 text-xs text-slate-500" },
          e("p", null, "© 2026 Chaudhary Muhammad Uzair"),
          e(
            "div",
            { className: "flex gap-4" },
            e("a", { href: "#contact", className: "hover:text-slate-800" }, "Impressum"),
            e("a", { href: "#contact", className: "hover:text-slate-800" }, "Datenschutzerklärung")
          )
        )
      )
    )
  );
}
