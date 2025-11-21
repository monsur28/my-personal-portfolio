import React from "react";
import { Typewriter } from "react-simple-typewriter";

// Using the uploaded image path you provided. If you later move the image to your project's assets folder,
// update this src accordingly or import it as a module.
// Developer note: this path was provided from the uploaded asset.
import person from "../../assets/Monsur Logo.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="w-full px-4 py-12 lg:py-20 flex justify-center items-center bg-transparent"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Image – first on mobile, second on desktop */}
        <div className="flex justify-center lg:justify-end order-1 lg:order-2">
          <div
            className="relative rounded-2xl p-4 w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80
                       flex items-center justify-center
                       bg-gradient-to-br from-pink-50 to-rose-50 dark:from-slate-900/40 dark:to-slate-800/30
                       border border-gray-200 dark:border-gray-800 shadow-xl"
          >
            <img
              src={person}
              alt="Abul Monsur Mohammad Kachru"
              className="rounded-full object-cover w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 
                         border-4 border-white dark:border-slate-900 shadow-md"
            />

            {/* Floating skill tags (hidden on small screens) */}
            <div className="absolute -left-3 -top-3 hidden md:flex flex-col gap-2">
              <span className="px-2 py-1 text-xs rounded-md bg-white/90 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 border">UI/UX</span>
              <span className="px-2 py-1 text-xs rounded-md bg-white/90 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 border">Accessibility</span>
            </div>

            <div className="absolute -right-3 -bottom-3 hidden md:flex flex-col gap-2">
              <span className="px-2 py-1 text-xs rounded-md bg-white/90 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 border">Performance</span>
              <span className="px-2 py-1 text-xs rounded-md bg-white/90 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 border">Testing</span>
            </div>
          </div>
        </div>

        {/* Text – second on mobile, first on desktop */}
        <div
          className="relative rounded-2xl p-6 md:p-10 shadow-lg
                     bg-white/80 dark:bg-slate-900/60 backdrop-blur-sm
                     border border-gray-200 dark:border-gray-800
                     order-2 lg:order-1"
        >
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white">
            Abul Monsur Mohammad Kachru
          </h2>

          <h3 className="mt-3 text-lg lg:text-xl font-medium text-slate-700 dark:text-slate-300 min-h-[2.5rem]">
            <Typewriter
              words={[
                "I build responsive web apps",
                "I enjoy bringing ideas to life through code",
                "Frontend → learning backend & algorithms",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={65}
              deleteSpeed={45}
              delaySpeed={1200}
            />
          </h3>

          <p className="mt-4 text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Hi, I'm Abul Monsur Mohammad Kachru — a Senior Software Engineer specializing in full-stack development with React.js, Next.js, Node.js, and MongoDB. I design scalable architectures, automate workflows, integrate complex APIs, and deliver reliable, production-ready applications that solve real business problems.
          </p>

          {/* Tech badges */}
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              "React",
              "Tailwind",
              "TypeScript",
              "Node.js",
              "Express",
              "MongoDB",
              "HTML",
              "CSS",
            ].map((tech) => (
              <span
                key={tech}
                className="text-xs md:text-sm px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-transparent dark:border-gray-700 text-slate-800 dark:text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap gap-4 items-center">
            <a
              href="https://drive.google.com/file/d/14oF0of_YtmmezXlxn_pVn_W_sM-lvaJ3/view?usp=sharing"
              download="Abul_Monsur_Mohammad_Kachru_CV.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transform transition-transform duration-200 neon-button shadow-md"
              aria-label="Download CV"
            >
              <svg
                className="w-4 h-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v12m0 0l4-4m-4 4-4-4M20 20H4" />
              </svg>
              Download CV
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border border-gray-300 dark:border-gray-700 text-slate-800 dark:text-slate-100 bg-transparent hover:bg-gray-100 dark:hover:bg-slate-800 transition"
            >
              Contact
            </a>

            <a
              href="#projects"
              className="ml-auto md:ml-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 font-medium"
            >
              See Projects
            </a>
          </div>

          <div className="mt-6 text-xs text-slate-500 dark:text-slate-400">
            Open to freelance & full-time opportunities — available for remote work.
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
