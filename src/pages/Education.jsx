import React from "react";
import { motion } from "framer-motion";
import utemLogo from "../assets/logo-utem.png";
import ktehzaLogo from "../assets/logo-ktehza.png";
import deansAwardSem2Img from "../assets/dean-award-sem2-2425.jpg";
import deansAward1Img from "../assets/dean-award-1.jpg";
import deansAward2Img from "../assets/dean-award-2.jpg";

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

const deansAwardPhotos = [
  {
    src: deansAwardSem2Img,
    alt: "Wan Nur Insyirah holding her Dean's Award certificate for Semester 2, Session 2024/2025",
    caption: "Dean's Award certificate, Semester 2, Session 2024/2025",
    position: "object-[50%_70%]",
  },
  {
    src: deansAward2Img,
    alt: "Six FTMK classmates holding their Dean's Award certificates",
    caption: "Receiving the Dean's Award, Semester 1, Session 2025/2026, with fellow classmates",
    position: "object-[50%_100%]",
  },
  {
    src: deansAward1Img,
    alt: "Wan Nur Insyirah holding her Dean's Award certificate in front of the FTMK sign at UTeM",
    caption: "Dean's Award certificate, Semester 2, Session 2025/2026",
    position: "object-[50%_90%]",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Education = () => {
  return (
    <>
      {/* Education */}
      <section className="min-h-[70vh] py-16 px-6 md:px-12 lg:px-20 bg-orange-50">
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

      {/* Dean's Award */}
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-stone-800 mb-4 text-center"
            style={{ fontFamily: "satoshi-black" }}
          >
            Dean's Award
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-zinc-600 text-center max-w-3xl mx-auto mb-10"
            style={{ fontFamily: "satoshi-medium" }}
          >
            I was honoured with the Dean's Award by the Faculty of Information and
            Communication Technology (FTMK), UTeM, in recognition of excellent academic
            achievement in Semester 2 2024/2025, Semester 1 2025/2026 and Semester 2
            2025/2026. It reflects the steady effort I put into my studies every semester.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {deansAwardPhotos.map((p, i) => (
              <motion.figure
                key={p.alt}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="bg-orange-50 border-2 border-stone-900 rounded-xl shadow-md overflow-hidden"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className={`w-full aspect-[3/4] object-cover ${p.position}`}
                />
                <figcaption
                  className="p-4 text-sm text-zinc-700 text-center"
                  style={{ fontFamily: "satoshi-medium" }}
                >
                  {p.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

    </>
  );
};

export default Education;
