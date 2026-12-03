import React from "react";
import { motion } from "framer-motion";
import smartcareImg from "../assets/smartcare.png";
import smartcareWelcomeImg from "../assets/smartcare-welcome.png";
import smartcareStaffImg from "../assets/smartcare-staff.png";
import hotelImg from "../assets/hotel-reservation.png";
import masakgramImg from "../assets/masakgram.png";
import gestureImg from "../assets/gesture.png";
import tuitionImg from "../assets/tuition-fee.png";
import networkImg from "../assets/network-lab.png";

// HOW TO ADD A SCREENSHOT TO A PROJECT CARD
// 1. Put the image in src/assets (e.g. smartcare.png)
// 2. Add at the top:  import smartcareImg from "../assets/smartcare.png";
// 3. Set  image: smartcareImg  on that project below.
// Projects without an image show a coloured placeholder instead.
// To show a button on a card, fill in `link` (GitHub repo or live demo URL).

const Projects = () => {
  const projects = [
    {
      title: "SmartCare",
      shortName: "SmartCare",
      meta: "Mobile & Full-Stack Development | 2026 | Featured Project",
      subtitle: "Clinic Management Mobile & Web Application",
      description:
        "A comprehensive healthcare management system designed to streamline patient appointments, clinic records, and administrative workflows across mobile and web platforms.",
      contributions:
        "Designed user-friendly mobile interfaces in Figma based on HCI principles, developed the Android mobile application, and integrated real-time cloud database authentication and storage.",
      // several portrait phone screens: shown side by side, whole, on a tinted background
      images: [
        { src: smartcareWelcomeImg, alt: "SmartCare welcome screen where the user chooses patient or clinic staff" },
        { src: smartcareImg, alt: "SmartCare patient home screen with next appointment, book visit, chat assistant, follow-ups and records" },
        { src: smartcareStaffImg, alt: "SmartCare staff dashboard with appointments, attendance, patients, follow-ups and clinic rules" },
      ],
      imageClass: "bg-gradient-to-br from-sky-100 to-blue-200",
      link: "",
      tech: ["Kotlin", "XML", "Android Studio", "Supabase", "Figma", "GitHub"],
      placeholder: "from-rose-300 to-orange-200",
    },
    {
      title: "MasakGramPrompt",
      shortName: "MasakGramPrompt",
      meta: "Distributed Application Development | 2026",
      subtitle: "Distributed Nutritional Analysis Pipeline",
      description:
        "An automated data-processing pipeline that extracts cooking ingredients and calculates structured nutritional facts directly from cooking video transcripts.",
      contributions:
        "Built a Java-based processing service integrated with a local Large Language Model (LLM) to parse unstructured text into clean JSON records stored in a relational database.",
      image: masakgramImg,
      imageAlt: "MasakGramPrompt batch run screen with model selection, prompting techniques and execution status table",
      link: "",
      tech: ["Java", "Ollama (LLM)", "MySQL", "JSON", "Distributed Computing"],
      placeholder: "from-amber-200 to-rose-200",
    },
    {
      title: "AI Classroom Gesture Recognition",
      shortName: "Gesture Recognition",
      meta: "Artificial Intelligence | 2026",
      subtitle: "Classroom Hand Gesture Recognition Prototype",
      description:
        "A machine learning prototype developed to translate classroom hand gestures into readable text to assist inclusive communication.",
      contributions:
        "Trained and evaluated image classification models using Convolutional Neural Networks (CNN) to recognize distinct hand signs in real time.",
      image: gestureImg,
      imageAlt: "Teachable Machine model trained on four hand-sign classes (Writing, Counting, Reading, Understanding) with live webcam preview",
      link: "",
      tech: ["Python", "Convolutional Neural Networks (CNN)", "Teachable Machine"],
      placeholder: "from-orange-200 to-pink-200",
    },
    {
      title: "Hotel Reservation System",
      shortName: "Hotel Reservation",
      meta: "Software Engineering & Database Systems | 2025 – 2026",
      subtitle: "Console & database-connected reservation system",
      description:
        "Built a console and database-connected reservation system featuring role-based login, automated refund calculations, loyalty tiers, and revenue bar charts using Visual Studio and MariaDB.",
      contributions: "",
      image: hotelImg,
      imageAlt: "Hotel Reservation System console screen for registering a new staff account, with personal details hidden",
      link: "",
      tech: ["C++", "Java", "MySQL / MariaDB", "JDBC", "Visual Studio", "Eclipse"],
      placeholder: "from-rose-200 to-amber-100",
    },
    {
      title: "PC+ Tuition Management System",
      shortName: "PC+ Tuition",
      meta: "Object-Oriented Programming | 2025",
      subtitle: "Java Swing desktop application for tuition fee administration",
      description:
        "A desktop application that helps an administrator manage students and programmes, calculate semester fees with family and lump-sum discounts, record payments by cash, card or online banking, and review revenue in a management report that can be exported to PDF.",
      contributions: "",
      image: tuitionImg,
      imageAlt: "PC+ Tuition admin login screen and admin dashboard with navigation menu, recent payments and quick actions",
      imageClass: "object-contain bg-rose-50",
      link: "",
      tech: ["Java", "Java Swing", "JDBC", "MySQL", "MVC & DAO Pattern", "Eclipse"],
      placeholder: "from-rose-300 to-amber-200",
    },
    {
      title: "Network Design with Packet Tracer",
      shortName: "Packet Tracer Lab",
      meta: "Data Communication & Networking | 2026",
      subtitle: "DHCP, DNS and web server network simulation",
      description:
        "Designed and configured a switched network in Cisco Packet Tracer with a DHCP server, a DNS server and two web servers. PCs received addresses dynamically or by static setup, then were tested with ping and by browsing to internal and public-style domain names. Completed as a two-person lab exercise.",
      contributions: "",
      image: networkImg,
      imageAlt: "Packet Tracer topology with two switches, three PCs, a DHCP server, a DNS server and two web servers",
      imageClass: "object-contain bg-stone-100",
      link: "",
      tech: ["Cisco Packet Tracer", "DHCP", "DNS", "HTTP", "IPv4 Addressing", "Switching"],
      placeholder: "from-sky-200 to-rose-200",
    },
  ];

  return (
    <section className="py-16 px-4 bg-orange-50">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl text-stone-800 mb-6"
          style={{ fontFamily: "satoshi-black" }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>

        <motion.p
          className="mb-10 text-zinc-600 leading-relaxed max-w-2xl mx-auto text-base"
          style={{ fontFamily: "satoshi-medium" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Here are some of the projects I've worked on across mobile development,
          artificial intelligence, and database systems.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              {project.images ? (
                <div
                  className={`w-full h-64 flex items-center justify-center gap-3 px-4 py-3 ${project.imageClass || ""}`}
                >
                  {project.images.map((img) => (
                    <img
                      key={img.alt}
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-auto min-w-0 max-w-[32%] object-contain rounded-xl shadow-md"
                    />
                  ))}
                </div>
              ) : project.image ? (
                <img
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  className={`w-full h-64 ${project.imageClass || "object-cover object-top"}`}
                />
              ) : (
                <div
                  className={`w-full h-64 bg-gradient-to-br ${project.placeholder} flex items-center justify-center px-4`}
                  role="img"
                  aria-label={`${project.title} placeholder`}
                >
                  <span
                    className="text-stone-800/70 text-2xl text-center"
                    style={{ fontFamily: "satoshi-black" }}
                  >
                    {project.shortName}
                  </span>
                </div>
              )}

              <div className="p-6 text-left flex flex-col flex-1">
                <p
                  className="text-xs uppercase tracking-wide text-rose-600 mb-1"
                  style={{ fontFamily: "satoshi-bold" }}
                >
                  {project.meta}
                </p>
                <h3
                  className="text-xl font-semibold text-stone-800"
                  style={{ fontFamily: "satoshi-bold" }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-sm text-stone-600 mb-3"
                  style={{ fontFamily: "satoshi-medium" }}
                >
                  {project.subtitle}
                </p>
                <p
                  className="text-zinc-600 text-sm mb-3"
                  style={{ fontFamily: "satoshi-medium" }}
                >
                  {project.description}
                </p>
                {project.contributions && (
                  <p
                    className="text-zinc-600 text-sm mb-4"
                    style={{ fontFamily: "satoshi-medium" }}
                  >
                    <span className="text-stone-800" style={{ fontFamily: "satoshi-bold" }}>
                      Key Contributions:{" "}
                    </span>
                    {project.contributions}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 mb-4 mt-auto">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-rose-200 text-rose-800 px-2 py-1 rounded-full text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start bg-rose-300 border border-stone-800 text-stone-800 px-4 py-2 rounded-sm text-sm font-semibold hover:bg-rose-400 transition-colors"
                    style={{ fontFamily: "satoshi-medium" }}
                  >
                    View Project
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
