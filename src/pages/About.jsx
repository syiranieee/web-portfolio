import React from "react";
import myImg from '../assets/profile.jpg';
import { motion } from "framer-motion";

const facts = [
  { label: "Program", value: "Bachelor of Computer Science (BITS), FTMK, UTeM" },
  { label: "Status", value: "Year 3 Undergraduate" },
  { label: "Based in", value: "Penang, Malaysia" },
  { label: "Languages", value: "Bahasa Melayu (Native), English (MUET Band 3.5)" },
];

const coursework = [
  "Human-Computer Interaction (HCI)",
  "Mobile Application Development",
  "Distributed Application Development",
  "Artificial Intelligence",
  "Information Security",
  "Requirements Engineering",
  "Software Verification & Validation",
  "Object-Oriented Programming",
  "Database Design",
  "Data Communication & Networking",
];

// To add dates or duties, add a `period` string and/or more lines to `points`.
const experience = [
  {
    role: "Part-Time Food & Beverage (F&B) Staff",
    company: "Sushi King",
    location: "Penang, Malaysia",
    period: "June 2024 – August 2024",
    points: ["Worked part-time in food and beverage service at Sushi King, Penang."],
  },
];

const qualities = [
  {
    title: "Analytical Problem-Solver",
    desc: "Experienced in breaking down complex system requirements, debugging multi-node networks, and designing normalized database schemas.",
  },
  {
    title: "User-Centric Thinker",
    desc: "Passionate about applying HCI and UI/UX principles so software is not only functional, but intuitive and accessible.",
  },
  {
    title: "Adaptable Team Collaborator",
    desc: "Proven track record working across Git/GitHub feature branches and agile student teams to deliver full-stack, AI, and networking projects on schedule.",
  },
  {
    title: "Continuous Learner",
    desc: "Proactive in exploring emerging tools, from local LLMs and cloud backends (Supabase) to Linux security hardening.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <>
      {/* Intro */}
      <section className="min-h-screen flex flex-col -mt-10 md:flex-row items-center justify-center px-8 md:px-30 py-16 bg-white">

        {/* Left: Image */}
        <motion.div
          className="md:w-1/2 flex justify-center mb-10 md:mb-0"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src={myImg}
            alt="Wan Nur Insyirah"
            className="w-90 md:w-94 h-90 md:h-94 object-cover object-[50%_35%] border-7 border-stone-900 rounded-full shadow-lg"
          />
        </motion.div>

        {/* Right: Text */}
        <motion.div
          className="md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl md:text-4xl mb-4 text-stone-800"
            style={{ fontFamily: 'satoshi-black' }}
          >
            About Me
          </h2>
          <p
            className="text-zinc-600 leading-relaxed mb-6"
            style={{ fontFamily: 'satoshi-medium' }}
          >
            Hi! I'm <span className="font-semibold text-stone-800">Wan Nur Insyirah binti Wan Mohd Ali</span>,
            a Year 3 Computer Science undergraduate at the Faculty of Information and
            Communication Technology (FTMK), Universiti Teknikal Malaysia Melaka (UTeM),
            originally from Penang.
          </p>
          <p
            className="text-zinc-600 leading-relaxed mb-6"
            style={{ fontFamily: 'satoshi-medium' }}
          >
            With hands-on experience in mobile application development, database design,
            and UI/UX prototyping, I enjoy building practical, user-centered digital
            solutions. I am currently preparing for upcoming software development and IT
            internship opportunities where I can apply my technical and UI/UX skills.
          </p>

          {/* Quick facts */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 text-left"
            initial="hidden"
            whileInView="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.2 } }
            }}
            viewport={{ once: true }}
          >
            {facts.map((item, i) => (
              <motion.div
                key={i}
                className="bg-orange-100 p-4 rounded-lg shadow"
                variants={fadeUp}
                transition={{ duration: 0.6 }}
              >
                <h3
                  className="text-stone-800 text-sm uppercase tracking-wide"
                  style={{ fontFamily: 'satoshi-bold' }}
                >
                  {item.label}
                </h3>
                <p
                  className="text-sm text-zinc-700 mt-1"
                  style={{ fontFamily: 'satoshi-medium' }}
                >
                  {item.value}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Education */}
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-orange-50">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-stone-800 mb-10 text-center"
            style={{ fontFamily: "satoshi-black" }}
          >
            Education
          </motion.h2>

          <div className="space-y-6">
            {/* Tertiary */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white border-2 border-stone-900 rounded-xl shadow-md p-6 text-left"
            >
              <p className="text-xs uppercase tracking-wide text-rose-600" style={{ fontFamily: "satoshi-bold" }}>
                Tertiary Education (Current)
              </p>
              <h3 className="text-xl text-stone-800 mt-1" style={{ fontFamily: "satoshi-bold" }}>
                Bachelor of Computer Science (Software Development / BITS)
              </h3>
              <p className="text-zinc-600 mt-1" style={{ fontFamily: "satoshi-medium" }}>
                Faculty of Information and Communication Technology (FTMK), Universiti Teknikal Malaysia Melaka (UTeM)
              </p>
              <p className="text-sm text-zinc-500 mt-1" style={{ fontFamily: "satoshi-medium" }}>
                October 2024 – April 2028 (Expected) | Year 3 Undergraduate
              </p>

              <h4 className="text-stone-800 mt-5 mb-2 text-sm" style={{ fontFamily: "satoshi-bold" }}>
                Relevant Coursework
              </h4>
              <div className="flex flex-wrap gap-2">
                {coursework.map((c) => (
                  <span
                    key={c}
                    className="bg-rose-200 text-rose-800 px-2 py-1 rounded-full text-xs"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Pre-university */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white border-2 border-stone-900 rounded-xl shadow-md p-6 text-left"
            >
              <p className="text-xs uppercase tracking-wide text-rose-600" style={{ fontFamily: "satoshi-bold" }}>
                Pre-University Education
              </p>
              <h3 className="text-xl text-stone-800 mt-1" style={{ fontFamily: "satoshi-bold" }}>
                Sijil Tinggi Persekolahan Malaysia (STPM)
              </h3>
              <p className="text-zinc-600 mt-1" style={{ fontFamily: "satoshi-medium" }}>
                Kolej Tingkatan Enam Haji Zainul Abidin, Penang
              </p>
              <p className="text-sm text-zinc-500 mt-1" style={{ fontFamily: "satoshi-medium" }}>
                Completed prior to 2024
              </p>
              <p className="text-sm text-zinc-600 mt-3" style={{ fontFamily: "satoshi-medium" }}>
                Built a strong academic foundation in analytical thinking, mathematics,
                and structured problem-solving prior to pursuing Computer Science at UTeM.
              </p>
            </motion.div>

            {/* Credentials */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white border-2 border-stone-900 rounded-xl shadow-md p-6 text-left"
            >
              <p className="text-xs uppercase tracking-wide text-rose-600" style={{ fontFamily: "satoshi-bold" }}>
                Language & Academic Credentials
              </p>
              <ul className="mt-2 space-y-2 text-zinc-700 text-sm" style={{ fontFamily: "satoshi-medium" }}>
                <li>
                  <span className="text-stone-800" style={{ fontFamily: "satoshi-bold" }}>
                    Malaysian University English Test (MUET):
                  </span>{" "}
                  Band 3.5
                </li>
                <li>
                  <span className="text-stone-800" style={{ fontFamily: "satoshi-bold" }}>
                    Dean's Award, UTeM:
                  </span>{" "}
                  Semester 2 2024/2025, Semester 1 2025/2026 and Semester 2 2025/2026
                </li>
                <li>
                  <span className="text-stone-800" style={{ fontFamily: "satoshi-bold" }}>
                    Academic Sponsorship:
                  </span>{" "}
                  Recipient of the Jabatan Perkhidmatan Awam (JPA) Program Ijazah Dalam Negara (PIDN) scholarship.
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-stone-800 mb-10 text-center"
            style={{ fontFamily: "satoshi-black" }}
          >
            Experience
          </motion.h2>

          <div className="space-y-6">
            {experience.map((job, i) => (
              <motion.div
                key={`${job.company}-${job.role}`}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-orange-50 border-2 border-stone-900 rounded-xl shadow-md p-6 text-left"
              >
                <h3 className="text-xl text-stone-800" style={{ fontFamily: "satoshi-bold" }}>
                  {job.role}
                </h3>
                <p className="text-zinc-600 mt-1" style={{ fontFamily: "satoshi-medium" }}>
                  {job.company}, {job.location}
                </p>
                {job.period && (
                  <p className="text-sm text-zinc-500 mt-1" style={{ fontFamily: "satoshi-medium" }}>
                    {job.period}
                  </p>
                )}
                <ul
                  className="mt-3 list-disc pl-5 space-y-1 text-sm text-zinc-700"
                  style={{ fontFamily: "satoshi-medium" }}
                >
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Qualities */}
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-orange-50">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-stone-800 mb-10 text-center"
            style={{ fontFamily: "satoshi-black" }}
          >
            Personal Qualities
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {qualities.map((q, i) => (
              <motion.div
                key={q.title}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="bg-orange-100 p-6 rounded-lg shadow text-left"
              >
                <h3 className="text-stone-800 text-lg" style={{ fontFamily: "satoshi-bold" }}>
                  {q.title}
                </h3>
                <p className="text-sm text-zinc-600 mt-2" style={{ fontFamily: "satoshi-medium" }}>
                  {q.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
