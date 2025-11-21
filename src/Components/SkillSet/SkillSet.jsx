import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaBootstrap,
  FaStripe,
} from "react-icons/fa";
import { IoLogoFirebase, IoLogoVercel } from "react-icons/io5";
import { TiDatabase } from "react-icons/ti";
import { BiLogoNetlify } from "react-icons/bi";
import { RiNextjsFill } from "react-icons/ri";
import { SiMongodb, SiRender, SiSocketdotio, SiMongoose } from "react-icons/si";

/**
 * NOTE: using the uploaded file path you provided earlier as an image
 * (developer instruction). Replace with your project asset import if needed.
 */
import cIcon from "../../assets/c.png";
/* Raw skill set: mixing component icons and image/icon-urls (strings) */
const RAW_SKILLS = {
  "Programming Languages": [
    { name: "C", icon: cIcon, level: 70 },
    { name: "JavaScript", icon: FaJs, level: 90 },
    { name: "HTML", icon: FaHtml5, level: 95 },
    { name: "CSS", icon: FaCss3Alt, level: 92 },
  ],
  Technologies: [
    { name: "React", icon: FaReact, level: 92 },
    { name: "Next.js", icon: RiNextjsFill, level: 88 },
    { name: "Tailwind CSS", icon: FaCss3Alt, level: 88 },
    { name: "Bootstrap", icon: FaBootstrap, level: 80 },
    { name: "MongoDB", icon: SiMongodb, level: 78 },
    { name: "Mongoose", icon: SiMongoose, level: 74 },
    { name: "Firebase", icon: IoLogoFirebase, level: 75 },
    { name: "Socket.IO", icon: SiSocketdotio, level: 68 },
    { name: "Stripe", icon: FaStripe, level: 60 },
  ],
  "Tools & Hosting": [
    { name: "Vercel", icon: IoLogoVercel, level: 88 },
    { name: "Netlify", icon: BiLogoNetlify, level: 82 },
    { name: "Render", icon: SiRender, level: 70 },
  ],
};

const CATEGORIES = ["All", ...Object.keys(RAW_SKILLS)];

/* Circular progress component (SVG) */
function CircularProgress({ pct = 0, size = 64, stroke = 8 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (pct / 100) * circumference;
  return (
    <svg width={size} height={size} className="block">
      <defs>
        <linearGradient id="grad" x1="0%" x2="100%">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="50%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <g transform={`translate(${size / 2}, ${size / 2})`}>
        {/* background ring */}
        <circle
          r={radius}
          fill="none"
          stroke="rgba(15,23,42,0.06)"
          strokeWidth={stroke}
        />
        {/* progress */}
        <circle
          r={radius}
          fill="none"
          stroke="url(#grad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference - dash}`}
          strokeDashoffset={0}
          transform={`rotate(-90)`}
        />
        {/* center text */}
        <text
          x="0"
          y="4"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill="currentColor"
          className="text-slate-800 dark:text-slate-100"
        >
          {pct}%
        </text>
      </g>
    </svg>
  );
}

export default function SkillSetV2() {
  const [active, setActive] = useState("All");
  const [q, setQ] = useState("");

  const allItems = useMemo(
    () =>
      Object.keys(RAW_SKILLS).flatMap((cat) =>
        RAW_SKILLS[cat].map((s) => ({ ...s, category: cat }))
      ),
    []
  );

  const filtered = useMemo(() => {
    return allItems.filter((s) => {
      const matchCategory = active === "All" ? true : s.category === active;
      const matchQuery = s.name.toLowerCase().includes(q.toLowerCase());
      return matchCategory && matchQuery;
    });
  }, [allItems, active, q]);

  const topSkills = useMemo(() => {
    return [...allItems]
      .sort((a, b) => b.level - a.level)
      .slice(0, 3)
      .map((s) => s.name);
  }, [allItems]);

  return (
    <section className="w-full max-w-6xl mx-auto p-6 lg:p-10">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left column: header + controls + highlights */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-emerald-400 to-indigo-500">
              Skills & Tools
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Technologies I use to build production-grade web apps — tap a
              category or search to filter.
            </p>
          </div>

          {/* category pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all focus:outline-none ${
                  active === c
                    ? "bg-gradient-to-r from-pink-400 to-indigo-500 text-white shadow-lg transform scale-100"
                    : "bg-white/60 dark:bg-white/5 border border-gray-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* search */}
          <div className="mt-3">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search skills..."
              className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white/60 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          {/* Highlights */}
          <div className="mt-4 grid grid-cols-1 gap-3">
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="p-4 rounded-xl bg-gradient-to-br from-white/80 to-indigo-50 dark:from-slate-900 dark:to-slate-800 border border-gray-100 dark:border-slate-700"
            >
              <div className="text-sm text-slate-500 dark:text-slate-400">Total</div>
              <div className="mt-1 font-bold text-2xl">{allItems.length}</div>
              <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {topSkills.join(" · ")}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-4 rounded-xl bg-gradient-to-br from-white/80 to-emerald-50 dark:from-slate-900 dark:to-slate-800 border border-gray-100 dark:border-slate-700"
            >
              <div className="text-sm text-slate-500 dark:text-slate-400">
                Availability
              </div>
              <div className="mt-1 font-bold text-2xl">Open to work</div>
              <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Remote · Freelance · Full-time
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right column: skill grid */}
        <div className="w-full lg:w-2/3">
          <motion.ul
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
          >
            {filtered.length === 0 ? (
              <li className="col-span-full p-6 rounded-xl bg-white/60 dark:bg-slate-900/50 border border-gray-100 dark:border-slate-800 text-center text-slate-500">
                No skills match your search.
              </li>
            ) : (
              filtered.map((skill, idx) => (
                <motion.li
                  key={skill.name + idx}
                  layout
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative p-4 rounded-2xl bg-gradient-to-br from-white to-white/70 dark:from-slate-800 dark:to-slate-800/60 border border-gray-100 dark:border-slate-700 shadow-md flex flex-col items-center gap-3"
                >
                  {/* icon + circular progress */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-gradient-to-br from-indigo-50 to-pink-50 shadow-inner">
                      {typeof skill.icon === "string" ? (
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <skill.icon size={28} className="text-indigo-600" />
                      )}
                    </div>

                    <div className="flex flex-col items-start">
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {skill.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {skill.category}
                      </div>
                    </div>
                  </div>

                  {/* Circular progress + small details */}
                  <div className="mt-2">
                    <CircularProgress pct={skill.level} size={84} stroke={8} />
                  </div>

                  <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Proficiency
                  </div>

                  {/* subtle tag */}
                  <div className="absolute top-3 right-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-white/60 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">
                      {skill.level}%
                    </span>
                  </div>
                </motion.li>
              ))
            )}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
