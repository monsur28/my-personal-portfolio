
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaCalendarAlt } from "react-icons/fa";

/**
 * Visual accent image (uploaded file path)
 * Developer note: this local path was provided earlier and can be swapped
 * to an import if you move the image into your project's assets.
 */
const accentImage = "https://i.ibb.co.com/fFtZ4x7/IMG-20240913-WA0041.jpg";

const experiences = [
  {
    title: "Senior Software Developer",
    company: "Maxtech IT & AI Automation Agency",
    duration: "Nov 2025 - Present",
    tech: ["React", "Next.js", "Node.js", "Postgres", "Tailwind"],
    responsibilities: [
      "Delivered multiple ERP modules using Next.js & Node.js with robust testing.",
      "Led root-cause analysis and triaged complex production incidents.",
      "Partnered with product and QA to design new features and ship on schedule.",
      "Optimized critical pages and lowered client-perceived load times.",
    ],
    link: "https://www.maxtechbd.com",
    type: "Full-time",
    location: "Agrabad, Chattogram, Bangladesh",
  },
  {
    title: "Frontend Developer",
    company: "Twintech Soft.",
    duration: "Dec 2024 - Oct 2025",
    tech: ["React", "Next.js", "TypeScript", "Tailwind", "ShadCN"],
    responsibilities: [
      "Built scalable web apps with React, Next.js and TypeScript.",
      "Integrated REST APIs and improved data-fetch efficiency.",
      "Implemented accessible, pixel-perfect UIs using Tailwind.",
    ],
    link: "https://www.twintechsoft.com",
    type: "Remote / Full-time",
    location: "Dhaka, Bangladesh",
  },
  {
    title: "Freelance SEO Consultant",
    company: "Fiverr",
    duration: "2019 - Present",
    tech: ["SEO", "Analytics", "Content Strategy"],
    responsibilities: [
      "Optimized client websites for search and conversion.",
      "Performed keyword research and technical SEO audits.",
      "Analyzed site performance and fixed broken links across niches.",
    ],
    link: "https://www.fiverr.com/abulmonsur28",
    type: "Freelance",
    location: "Remote",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="w-full max-w-6xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 shadow-lg">
            <img
              src={accentImage}
              alt="accent"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              Work Experience
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-300 max-w-xl">
              Roles where I shipped products, led debugging, and collaborated
              with cross-functional teams to deliver production-grade software.
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          <span className="inline-flex items-center text-sm text-gray-500 bg-gray-100 dark:bg-slate-800 px-3 py-1 rounded-full">
            <FaCalendarAlt className="mr-2" /> Available: Open to opportunities
          </span>
        </div>
      </div>

      {/* Timeline container */}
      <div className="relative">
        {/* Vertical timeline line for md+ screens */}
        <div
          className="hidden md:block absolute left-10 top-0 bottom-0 w-1"
          aria-hidden
        >
          <div className="h-full w-full rounded-l-full bg-gradient-to-b from-pink-300 via-emerald-300 to-indigo-400 opacity-60" />
        </div>

        <ul className="space-y-8 md:pl-20">
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.li
                key={exp.company + idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`relative md:flex md:items-start md:gap-6 ${
                  // On desktop alternate side by switching layout order and alignment
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline node */}
                <div className="absolute md:static left-0 md:left-8 -ml-3 md:-ml-0 top-2 md:top-6">
                  <div className="w-6 h-6 md:w-5 md:h-5 rounded-full bg-white border-4 border-pink-400 shadow" />
                </div>

                {/* Card */}
                <div
                  className={`flex-1 md:max-w-[65%] ${
                    isEven ? "md:translate-x-2" : "md:translate-x-[-2px]"
                  }`}
                >
                  <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-800 overflow-hidden">
                    <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <div className="flex flex-col">
                            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                              {exp.title}
                            </h3>
                            <div className="mt-1 text-sm text-gray-500 dark:text-gray-300">
                              <span className="font-medium text-gray-700 dark:text-gray-200">
                                {exp.company}
                              </span>{" "}
                              •{" "}
                              <span className="text-gray-500 dark:text-gray-400">
                                {exp.location}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 text-sm text-gray-600 dark:text-gray-300 flex items-center gap-3">
                          <strong className="text-gray-800 dark:text-gray-100">
                            {exp.duration}
                          </strong>
                          <span className="ml-1 inline-block px-2 py-0.5 rounded-full text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300">
                            {exp.type}
                          </span>
                        </div>

                        <ul className="mt-4 list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 text-sm">
                          {exp.responsibilities.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {exp.tech.map((t) => (
                            <span
                              key={t}
                              className="text-xs px-2 py-1 rounded-full bg-gradient-to-r from-pink-50 to-indigo-50 text-gray-800 dark:bg-slate-800 dark:text-slate-200 border border-gray-100"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action area */}
                      <div className="flex-shrink-0 flex flex-col items-end gap-3">
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-emerald-400 to-indigo-500 text-white shadow hover:scale-105 transform transition"
                        >
                          <FaExternalLinkAlt />
                          <span className="text-sm">View</span>
                        </a>

                        <a
                          href="#contact"
                          className="text-sm px-3 py-2 rounded-md border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 bg-white/70 dark:bg-black/20"
                        >
                          Message
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
