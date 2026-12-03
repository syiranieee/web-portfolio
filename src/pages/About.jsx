import React from "react";
import myImg from '../assets/profile-home.jpg';
import { motion } from "framer-motion";
import { MdEmail, MdSchool, MdLocationOn } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const facts = [
  { label: "Program", value: "Bachelor of Computer Science (BITS), FTMK, UTeM" },
  { label: "Status", value: "Year 3 Undergraduate" },
  { label: "Based in", value: "Penang, Malaysia" },
  { label: "Languages", value: "Bahasa Melayu (Native), English (MUET Band 3.5)" },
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

const contacts = [
  { label: "Personal Email", value: "syirahali18@gmail.com", href: "mailto:syirahali18@gmail.com", icon: <MdEmail size={30} /> },
  { label: "University Email", value: "b032410553@student.utem.edu.my", href: "mailto:b032410553@student.utem.edu.my", icon: <MdSchool size={30} /> },
  { label: "Location", value: "Penang, Malaysia", icon: <MdLocationOn size={30} /> },
  { label: "GitHub", value: "github.com/syiranieee", href: "https://github.com/syiranieee", external: true, icon: <FaGithub size={30} /> },
  { label: "LinkedIn", value: "linkedin.com/in/wan-nur-insyirah-31731b38a", href: "https://www.linkedin.com/in/wan-nur-insyirah-31731b38a", external: true, icon: <FaLinkedin size={30} /> },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <>
      {/* Intro */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-8 md:px-30 py-16 bg-white">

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
      {/* Contact Details */}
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
            Contact Details
          </motion.h2>
          <p
            className="text-zinc-600 text-center mb-10"
            style={{ fontFamily: "satoshi-medium" }}
          >
            I am open to software engineering and IT internship opportunities. You can also
            use the Contact Me button at the top of the page to send a message.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contacts.map((c, i) => (
              <motion.div
                key={c.label}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className={`bg-orange-100 p-5 rounded-lg shadow text-left flex items-center gap-4 ${
                  i === contacts.length - 1 && contacts.length % 2 === 1 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="text-rose-500 shrink-0">{c.icon}</div>
                <div className="min-w-0">
                  <h3 className="text-stone-800 text-sm uppercase tracking-wide" style={{ fontFamily: "satoshi-bold" }}>
                    {c.label}
                  </h3>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                      className="text-sm text-zinc-700 hover:text-rose-500 break-all"
                      style={{ fontFamily: "satoshi-medium" }}
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-sm text-zinc-700" style={{ fontFamily: "satoshi-medium" }}>
                      {c.value}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
