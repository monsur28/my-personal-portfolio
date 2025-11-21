
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const EducationSection = () => {
  const educations = [
    {
      institution: "Chittagong Polytechnic Institute",
      degree: "Diploma in Civil Engineering",
      year: "2019",
    },
    {
      institution: "University of Creative Technology Chittagong",
      degree: "BSc in Computer Science and Engineering",
      year: "2025",
    },
  ];

  return (
    <section id="education" className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-indigo-500">
            Education
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            My academic background and continuous learning journey.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-300 via-emerald-300 to-indigo-400 dark:opacity-40 rounded-full"></div>

          <div className="space-y-10">
            {educations.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                viewport={{ once: true }}
                className={`relative flex ${
                  index % 2 === 0 ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Card */}
                <div className="bg-white dark:bg-slate-900 w-full md:w-[48%] p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-800 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 shadow-inner">
                      <FaGraduationCap size={28} />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">{edu.degree}</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {edu.institution}
                      </p>
                      <span className="mt-2 inline-block text-sm px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                        {edu.year ? `Graduated: ${edu.year}` : "Ongoing"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 top-6 w-5 h-5 bg-white dark:bg-slate-900 border-4 border-pink-400 rounded-full shadow"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
