import React from 'react'
import { Link } from 'react-router-dom'
import profileImg from '../assets/profile-home.jpg'
import { TypeAnimation } from 'react-type-animation'
import { FaMobileAlt, FaDatabase } from 'react-icons/fa'
import { MdStyle } from 'react-icons/md'
import { motion } from 'framer-motion'

const LandingPage = ({ heroOnly = false }) => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-between -mt-10 bg-orange-50 px-10 md:px-16 py-12 gap-10 md:gap-0">

        {/* LEFT: Text Section */}
        <motion.div
          className="md:w-1/2 text-center md:text-left md:ml-10 lg:ml-20"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl text-stone-800 mb-4" style={{fontFamily: 'satoshi-black'}}>
            Hi, I’m Wan Nur Insyirah
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl text-stone-800 mb-6" style={{fontFamily: 'satoshi-medium'}}>
            Aspiring
            <span className="ml-2 block sm:inline">
              <TypeAnimation
                sequence={[
                  'Software Developer',
                  2000,
                  'Mobile App Developer',
                  2000,
                  'UI/UX Enthusiast',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-xl sm:text-2xl md:text-3xl text-rose-600 font-bold"
              />
            </span>
          </p>

          <p
            className="mt-4 text-lg text-stone-700 italic"
            style={{ fontFamily: 'satoshi-medium' }}
          >
            Building practical, user-centered digital solutions.
          </p>

          <p
            className="mt-3 inline-block bg-rose-100 text-rose-700 text-sm px-3 py-1 rounded-full border border-rose-300"
            style={{ fontFamily: 'satoshi-medium' }}
          >
            Open for Software Engineering / IT Internship
          </p>

          <div>
            <Link
              to="/#projects"
              className="mt-6 inline-block text-rose-500 tracking-wide hover:underline underline-offset-4 decoration-2 transition-all"
              style={{ fontFamily: 'satoshi-bold' }}
            >
              View my work →
            </Link>
          </div>

        </motion.div>

        {/* RIGHT: Image Section */}
        <motion.div
          className="md:w-1/2 flex justify-center mt-10 md:mt-0"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src={profileImg}
            alt="Wan Nur Insyirah"
            className="w-80 h-auto object-cover drop-shadow-[15px_15px_0px_black] rounded-lg md:ml-8"
          />
        </motion.div>
      </section>

      {/* ABOUT + HIGHLIGHTS (hidden on the one-page layout, where the About section follows) */}
      {!heroOnly && (
      <section className="bg-white py-16 px-6 md:px-12 lg:px-20 mt-10 mb-10">
        {/* About Me */}
        <motion.div
          className="max-w-4xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl text-stone-800 mb-4" style={{fontFamily: 'satoshi-bold'}}>About Me</h2>
          <p className="text-zinc-600 max-w-2xl mx-auto text-sm sm:text-base" style={{fontFamily: 'satoshi-medium'}}>
            I am a Year 3 Computer Science student at FTMK, Universiti Teknikal Malaysia
            Melaka (UTeM), originally from Penang. With hands-on experience in mobile
            application development, database design, and UI/UX prototyping, I enjoy
            building practical, user-centered digital solutions. I am currently preparing
            for upcoming software development and IT internship opportunities where I can
            apply my technical and UI/UX skills.
          </p>
        </motion.div>

        {/* Highlights */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <FaMobileAlt size={70} />, title: 'Mobile App Development', desc: 'Building Android apps with Kotlin, XML and Android Studio, backed by cloud services such as Supabase.' },
            { icon: <MdStyle size={70} />, title: 'UI/UX & HCI', desc: 'Designing intuitive, accessible interfaces in Figma using Human-Computer Interaction principles.' },
            { icon: <FaDatabase size={70} />, title: 'Databases & Systems', desc: 'Designing normalized schemas in MySQL / MariaDB and working with Linux, virtualization and networking labs.' }
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-orange-50 border-2 border-stone-900 p-6 rounded-xl shadow-md text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-black mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-base sm:text-lg" style={{fontFamily: 'satoshi-bold'}}>{item.title}</h3>
              <p className="text-zinc-600 mt-2 text-xs sm:text-sm" style={{fontFamily: 'satoshi-medium'}}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
      )}
    </>
  )
}

export default LandingPage
