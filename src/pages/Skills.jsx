import React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  FaJava,
  FaPython,
  FaHtml5,
  FaGitAlt,
  FaLinux,
  FaDatabase,
} from "react-icons/fa";
import {
  SiCplusplus,
  SiKotlin,
  SiR,
  SiAndroidstudio,
  SiSupabase,
  SiFigma,
  SiMysql,
  SiVmware,
} from "react-icons/si";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Skills = () => {
  const skills = [
    { icon: <FaJava className="text-red-500 text-8xl" />, name: "Java" },
    { icon: <SiCplusplus className="text-blue-600 text-8xl" />, name: "C++" },
    { icon: <SiKotlin className="text-purple-500 text-8xl" />, name: "Kotlin" },
    { icon: <FaPython className="text-yellow-500 text-8xl" />, name: "Python" },
    { icon: <FaDatabase className="text-stone-600 text-8xl" />, name: "SQL" },
    { icon: <SiR className="text-blue-500 text-8xl" />, name: "R" },
    { icon: <SiAndroidstudio className="text-green-500 text-8xl" />, name: "Android Studio" },
    { icon: <FaHtml5 className="text-orange-500 text-8xl" />, name: "HTML/CSS" },
    { icon: <SiSupabase className="text-emerald-500 text-8xl" />, name: "Supabase" },
    { icon: <SiFigma className="text-pink-500 text-8xl" />, name: "Figma" },
    { icon: <SiMysql className="text-sky-700 text-8xl" />, name: "MySQL" },
    { icon: <FaLinux className="text-stone-800 text-8xl" />, name: "Linux" },
    { icon: <SiVmware className="text-slate-500 text-8xl" />, name: "VMware" },
    { icon: <FaGitAlt className="text-orange-600 text-8xl" />, name: "Git & GitHub" },
  ];

  const categories = [
    {
      title: "Programming Languages",
      items: ["Java", "C++", "Kotlin", "Python", "SQL", "R"],
    },
    {
      title: "Mobile & Web Technologies",
      items: ["Android Studio (XML)", "HTML/CSS", "Supabase", "REST APIs", "JSON"],
    },
    {
      title: "UI/UX & Design Tools",
      items: ["Figma", "Draw.io", "PlantUML", "Video Editing (YouTube Vlogs)"],
    },
    {
      title: "Systems, Networking & Databases",
      items: [
        "MySQL / MariaDB",
        "VMware Workstation Pro",
        "VirtualBox",
        "Kali/Debian Linux",
        "Cisco Packet Tracer",
        "Git & GitHub",
      ],
    },
  ];

  return (
    <>
      {/* Skills Section */}
      <section className="py-16 px-4 text-center">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl text-stone-800 mb-7"
          style={{ fontFamily: "satoshi-black" }}
        >
          My Tech Stack
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 text-zinc-600 leading-relaxed max-w-2xl mx-auto text-base md:text-lg"
          style={{ fontFamily: "satoshi-medium" }}
        >
          I work across mobile development, databases, and UI/UX design, from Kotlin
          and Android Studio to Supabase, MySQL and Figma, with Git/GitHub for version
          control and Linux/VMware for systems and security labs.
        </motion.p>

        <Carousel
          opts={{ loop: true }}
          plugins={[Autoplay({ delay: 2000 })]}
          className="w-full max-w-3xl mx-auto"
        >
          <CarouselContent className="flex items-center">
            {skills.map((skill, index) => (
              <CarouselItem
                key={skill.name}
                className="basis-1/4 md:basis-1/6 flex flex-col items-center"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center"
                >
                  {skill.icon}
                  <p
                    className="mt-2 text-sm text-center"
                    style={{ fontFamily: "satoshi-medium" }}
                  >
                    {skill.name}
                  </p>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* Technical Skills by category */}
      <section className="py-16 px-4 bg-rose-50">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-stone-800 mb-10"
            style={{ fontFamily: "satoshi-black" }}
          >
            Technical Skills
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, index) => (
              <motion.div
                key={cat.title}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                transition={{ delay: (index % 2) * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-rose-200 rounded-lg p-6 hover:shadow-lg transition-shadow text-left"
              >
                <h3
                  className="mb-4 text-lg md:text-xl text-stone-800"
                  style={{ fontFamily: "satoshi-bold" }}
                >
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="bg-white text-stone-800 px-3 py-1 rounded-full text-sm border border-stone-800"
                      style={{ fontFamily: "satoshi-medium" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;
