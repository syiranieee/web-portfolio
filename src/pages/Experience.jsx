import React from "react";
import { motion } from "framer-motion";
import wrurImg from "../assets/exp-wrur.jpg";
import treasureHunt1Img from "../assets/exp-treasure-hunt-1.jpg";
import treasureHunt2Img from "../assets/exp-treasure-hunt-2.jpg";
import workshop1Img from "../assets/exp-workshop-1.jpg";
import workshop2Img from "../assets/exp-workshop-2.jpg";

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

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Experience = () => {
  return (
    <>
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

    </>
  );
};

export default Experience;
