import React from "react";
import myImg from '../assets/profile.jpg';
import { motion } from "framer-motion";
import wrurImg from "../assets/exp-wrur.jpg";
import treasureHunt1Img from "../assets/exp-treasure-hunt-1.jpg";
import treasureHunt2Img from "../assets/exp-treasure-hunt-2.jpg";
import workshop1Img from "../assets/exp-workshop-1.jpg";
import workshop2Img from "../assets/exp-workshop-2.jpg";
import utemLogo from "../assets/logo-utem.png";
import ktehzaLogo from "../assets/logo-ktehza.png";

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

// University activities, newest first. Each photo: { src, alt, position (optional object-position class) }
const activities = [
  {
    role: "Volunteer",
    event: "Wakil Rakyat untuk Rakyat (WRUR) Programme, DUN Durian Tunggal",
    date: "31 October 2025",
    description:
      "Volunteered at a community programme in DUN Durian Tunggal, assisting local residents throughout the event.",
    photos: [
      {
        src: wrurImg,
        alt: "Volunteers from UTeM posing with banners in front of Balai Raya Taman Angkasa Nuri after the WRUR programme",
        position: "object-[50%_65%]",
      },
    ],
  },
  {
    role: "Coding Game Facilitator",
    event: "ICT Tech Treasure Hunt, D'FTMK-A-THON 2025",
    date: "28 April 2025",
    description:
      "Managed a coding game station at the ICT Tech Treasure Hunt, guiding participants through the coding challenges and keeping the activity running smoothly.",
    photos: [
      {
        src: treasureHunt1Img,
        alt: "Facilitator showing a laptop to a group of participants during the ICT Tech Treasure Hunt",
      },
      {
        src: treasureHunt2Img,
        alt: "Participants completing a card-based challenge at the facilitator's table during the ICT Tech Treasure Hunt",
        position: "object-[30%_60%]",
      },
    ],
  },
  {
    role: "Protocol Committee Member & Master of Ceremony (MC)",
    event: "Workshop 1 Clinic: Sequel 1, FTMK",
    date: "2 November 2024",
    description:
      "Served on the protocol committee and hosted the programme as Master of Ceremony (MC) for Workshop 1 Clinic: Sequel 1, a faculty workshop held at FTMK.",
    photos: [
      {
        src: workshop1Img,
        alt: "Group photo of the committee and participants at Workshop 1 Clinic: Sequel 1",
      },
      {
        src: workshop2Img,
        alt: "Master of Ceremony speaking on stage at Workshop 1 Clinic: Sequel 1",
        position: "object-[25%_35%]",
      },
    ],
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
              className="bg-white border-2 border-stone-900 rounded-xl shadow-md p-6 text-left flex flex-col md:flex-row md:items-start gap-5"
            >
              <img
                src={utemLogo}
                alt="Universiti Teknikal Malaysia Melaka (UTeM) logo"
                className="h-20 w-auto shrink-0 self-start object-contain"
              />
              <div className="flex-1">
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
              </div>
            </motion.div>

            {/* Pre-university */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white border-2 border-stone-900 rounded-xl shadow-md p-6 text-left flex flex-col md:flex-row md:items-start gap-5"
            >
              <img
                src={ktehzaLogo}
                alt="Kolej Tingkatan Enam Haji Zainul Abidin (KTEHZA) logo"
                className="h-20 w-auto shrink-0 self-start object-contain"
              />
              <div className="flex-1">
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
                July 2022 – April 2024
              </p>
              <span
                className="inline-block bg-rose-200 text-rose-800 px-3 py-1 rounded-full text-xs mt-3"
                style={{ fontFamily: "satoshi-bold" }}
              >
                STPM CGPA: 3.5
              </span>
              <p className="text-sm text-zinc-600 mt-3" style={{ fontFamily: "satoshi-medium" }}>
                Completed the Malaysian Higher School Certificate (STPM), which sharpened my
                analytical thinking and problem-solving skills and led me to pursue Computer Science at UTeM.
              </p>
              </div>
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
            Work Experience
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

      {/* University Experience */}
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
            University Experience
          </motion.h2>

          <div className="space-y-8">
            {activities.map((a, i) => (
              <motion.article
                key={a.event}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white border-2 border-stone-900 rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row text-left"
              >
                {/* Photos */}
                <div
                  className={`md:w-1/2 p-3 grid gap-2 content-center ${
                    a.photos.length > 1 ? "grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {a.photos.map((p) => (
                    <img
                      key={p.alt}
                      src={p.src}
                      alt={p.alt}
                      loading="lazy"
                      className={`w-full object-cover rounded-lg ${
                        a.photos.length > 1 ? "aspect-[4/3]" : "aspect-video"
                      } ${p.position || "object-center"}`}
                    />
                  ))}
                </div>

                {/* Details */}
                <div className="md:w-1/2 p-6 flex flex-col justify-center">
                  <p
                    className="text-xs uppercase tracking-wide text-rose-600"
                    style={{ fontFamily: "satoshi-bold" }}
                  >
                    {a.date}
                  </p>
                  <h3 className="text-xl text-stone-800 mt-1" style={{ fontFamily: "satoshi-bold" }}>
                    {a.role}
                  </h3>
                  <p className="text-zinc-600 mt-1" style={{ fontFamily: "satoshi-medium" }}>
                    {a.event}
                  </p>
                  <p className="text-sm text-zinc-700 mt-3" style={{ fontFamily: "satoshi-medium" }}>
                    {a.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Qualities */}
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
