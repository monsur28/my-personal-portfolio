import { useState } from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaStar, FaCodeBranch } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { TbBrandSocketIo } from "react-icons/tb";
import { FaDatabase, FaHtml5, FaCss3Alt, FaReact } from "react-icons/fa";
import { IoLogoFirebase } from "react-icons/io5";

// Project images (keep these imports if you actually have them in src/assets)
import BookNest from "../../assets/BookNest.jpg";
import madcamp from "../../assets/medcamp.png";
import volunteer from "../../assets/volunteer.png";
import art from "../../assets/art.png";
import devToolkitThumb from "../../assets/devtoolkit.png";

// Use the uploaded owner avatar from the conversation (local path)
const ownerAvatar =  "https://i.ibb.co.com/fFtZ4x7/IMG-20240913-WA0041.jpg";

/* Projects data */
const projects = [
  {
    id: "booknest",
    name: "BookNest",
    short: "E-commerce for book lovers",
    description:
      "An e-commerce site for books featuring Next.js, Socket.IO real-time updates, and multiple payment options. Built with a strong focus on checkout reliability and real-time order updates.",
    features: [
      "Advanced checkout with Stripe + SSLCOMMERZ",
      "NextAuth social login",
      "Realtime order & cart updates with Socket.IO",
      "Admin/manager panels",
    ],
    technologies: ["Next.js", "Tailwind", "Socket.IO", "Postgres"],
    techIcons: [<SiNextdotjs key="next" />, <RiTailwindCssFill key="tail" />, <TbBrandSocketIo key="socket" />, <FaDatabase key="db" />],
    liveLink: "https://booknest-self.vercel.app/",
    githubClientLink: "https://github.com/azaaaaaaaaad/booknest",
    githubServerLink: "https://github.com/monsur28/BookNest-SocketIO-Server",
    image: BookNest,
    owner: { name: "monsur28", avatar: ownerAvatar, repo: "monsur28/BookNest", stars: "—", forks: "—" },
  },
  {
    id: "medcamp",
    name: "Medical Camp",
    short: "Camp management platform",
    description:
      "Organize medical camps, registrations, and participant tracking with dashboards and organizer controls. Built with React and Firebase for fast iteration.",
    features: ["Participant registration", "Organizer panel", "Data dashboards"],
    technologies: ["React", "Firebase"],
    techIcons: [<FaHtml5 key="html5" />, <FaCss3Alt key="css3" />, <FaReact key="react" />, <IoLogoFirebase key="firebase" />],
    liveLink: "https://medcamp-525a3.web.app/",
    githubClientLink: "https://github.com/monsur28/medical-camp-client",
    githubServerLink: "https://github.com/monsur28/medical-camp-server",
    image: madcamp,
    owner: { name: "monsur28", avatar: ownerAvatar, repo: "monsur28/medical-camp", stars: "—", forks: "—" },
  },
  {
    id: "devtoolkit",
    name: "DevToolkit",
    short: "22 developer utilities in a single app",
    description:
      "DevToolkit is a suite of 22 developer utilities — formatters, converters, generators and testers — built with Next.js 14, shadcn/ui, and Tailwind. Lightweight, fast and practical.",
    features: ["JSON & code formatters", "curl → fetch/axios converter", "Cron & regex helpers"],
    technologies: ["Next.js", "shadcn/ui", "Tailwind", "TypeScript"],
    techIcons: [<SiNextdotjs key="next" />, <RiTailwindCssFill key="tail" />],
    liveLink: "https://dev-toolkit-beta.vercel.app/",
    githubClientLink: "https://github.com/monsur28/DevToolkit",
    githubServerLink: "https://github.com/monsur28/DevToolkit",
    image: devToolkitThumb,
    owner: {
      name: "Abul Monsur (monsur28)",
      avatar: ownerAvatar,
      repo: "monsur28/DevToolkit",
      description:
        "A set of utilities for developers: base64, json formatter, curl converter, cron builder, and more. Built with Next.js 14, shadcn/ui and Tailwind CSS.",
      stars: "—",
      forks: "—",
    },
  },
  {
    id: "volunteer",
    name: "Volunteer Management",
    short: "Volunteer & activity management",
    description:
      "Streamline volunteer activities, registration and management. Includes activity boards, registration flows and basic reporting.",
    features: ["Activity management", "Volunteer registration"],
    technologies: ["React", "Firebase"],
    techIcons: [<FaHtml5 key="html5" />, <FaCss3Alt key="css3" />, <FaReact key="react" />, <FaDatabase key="db" />],
    liveLink: "https://b9a11-volunteer-manageme-a83e2.web.app/",
    githubClientLink: "https://github.com/monsur28/volunteer-management-client",
    githubServerLink: "https://github.com/monsur28/volunteer-management-server",
    image: volunteer,
    owner: { name: "monsur28", avatar: ownerAvatar, repo: "monsur28/volunteer-management", stars: "—", forks: "—" },
  },
  {
    id: "art",
    name: "Creative Art & Craft",
    short: "Artisan e-commerce showcase",
    description:
      "High-end art & craft storefront with protected routes, secure auth and admin tooling for catalog management.",
    features: ["Protected routes", "Secure auth", "Admin tools"],
    technologies: ["React", "Firebase"],
    techIcons: [<FaHtml5 key="html5" />, <FaCss3Alt key="css3" />, <FaReact key="react" />, <IoLogoFirebase key="firebase" />],
    liveLink: "https://b9a9-art-craft-store.web.app/",
    githubClientLink: "https://github.com/monsur28/art-craft--store-client",
    githubServerLink: "https://github.com/monsur28/art-craft--store-server",
    image: art,
    owner: { name: "monsur28", avatar: ownerAvatar, repo: "monsur28/art-craft--store", stars: "—", forks: "—" },
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  const openModal = (p) => setSelected(p);
  const closeModal = () => setSelected(null);

  return (
    <section id="projects" className="w-full max-w-6xl mx-auto px-5 py-12">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-extrabold">Projects & Showcase</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Selected projects I built or contributed to — click any card for details.
        </p>
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg overflow-hidden flex flex-col border border-gray-100 dark:border-slate-800"
          >
            {/* Image header */}
            <div className="relative h-48 md:h-52 lg:h-44">
              <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
              {/* owner chip */}
              <div className="absolute left-4 top-4 flex items-center gap-3 bg-white/85 dark:bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm border border-gray-100">
                <img src={project.owner.avatar} alt={project.owner.name} className="w-8 h-8 rounded-full object-cover" />
                <div className="text-xs">
                  <div className="font-medium leading-none">{project.owner.name}</div>
                  <div className="text-[10px] text-gray-500">{project.owner.repo}</div>
                </div>
              </div>
              {/* tech badges top-right */}
              <div className="absolute right-4 top-4 hidden sm:flex gap-2">
                {project.techIcons.slice(0, 3).map((icon, i) => (
                  <span key={i} className="p-2 bg-white/80 dark:bg-black/30 rounded-md border border-gray-100 dark:border-slate-700">
                    {icon}
                  </span>
                ))}
              </div>
            </div>

            {/* body */}
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{project.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{project.short}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openModal(project)}
                    className="text-sm px-3 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 transition"
                    aria-label={`Details for ${project.name}`}
                  >
                    Details
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 items-center">
                {project.technologies.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-full bg-gradient-to-r from-pink-50 to-indigo-50 text-gray-800 dark:bg-slate-800 dark:text-slate-200 border border-gray-100">
                    {t}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-sm text-gray-700 dark:text-gray-300 line-clamp-3 flex-grow">{project.description}</p>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800">
                    <FaExternalLinkAlt /> Live
                  </a>

                  <a href={project.githubClientLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900">
                    <FaGithub /> Code
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-yellow-50 border border-yellow-100">
                    <FaStar className="text-yellow-600" /> {project.owner.stars ?? "—"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-gray-50 border border-gray-100">
                    <FaCodeBranch /> {project.owner.forks ?? "—"}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          {/* backdrop */}
          <div className="absolute inset-0 bg-black/50" onClick={closeModal} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 max-w-4xl w-full bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="grid md:grid-cols-3 gap-6 p-6 md:p-8">
              <div className="md:col-span-2">
                <div className="flex items-start gap-4">
                  <img src={selected.image} alt={selected.name} className="w-28 h-28 object-cover rounded-lg" />
                  <div>
                    <h3 className="text-2xl font-bold">{selected.name}</h3>
                    <p className="mt-1 text-gray-600 dark:text-gray-300">{selected.owner.description ?? selected.description}</p>
                    <div className="mt-3 flex gap-2 flex-wrap">
                      {selected.technologies.map((t, i) => (
                        <span key={i} className="px-2 py-1 text-xs rounded-full bg-indigo-50 border">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold">Features</h4>
                  <ul className="list-disc list-inside mt-3 text-gray-700 dark:text-gray-300">
                    {selected.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex gap-3 flex-wrap">
                  <a href={selected.liveLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 text-white">
                    Live Demo
                  </a>
                  <a href={selected.githubClientLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border">
                    Client Repo
                  </a>
                  <a href={selected.githubServerLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border">
                    Server Repo
                  </a>
                </div>
              </div>

              <aside className="md:col-span-1">
                <div className="bg-gray-50 dark:bg-slate-800 p-4 rounded-lg">
                  <div className="flex items-center gap-3">
                    <img src={selected.owner.avatar} alt={selected.owner.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <div className="font-semibold">{selected.owner.name}</div>
                      <div className="text-xs text-gray-500">{selected.owner.repo}</div>
                    </div>
                  </div>

                  <div className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Stars</span>
                      <strong>{selected.owner.stars ?? "—"}</strong>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">Forks</span>
                      <strong>{selected.owner.forks ?? "—"}</strong>
                    </div>

                    <div className="mt-4">
                      <a href={`https://github.com/${selected.owner.repo}`} target="_blank" rel="noopener noreferrer" className="text-sm inline-flex items-center gap-2 text-gray-700 dark:text-gray-200">
                        <FaGithub /> Open repository
                      </a>
                    </div>
                  </div>
                </div>

                <button onClick={closeModal} className="mt-4 w-full px-4 py-2 rounded-md bg-red-50 text-red-600">
                  Close
                </button>
              </aside>
            </div>
          </motion.div>
        </div>
      )}

      {/* reduced motion support */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important }
        }
      `}</style>
    </section>
  );
}
