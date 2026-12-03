import React, { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { MdEmail, MdSchool, MdLocationOn, MdWork } from "react-icons/md"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import ContactForm from "@/components/ContactForm"

const navMenu = [
  { id: "about", href: "/#about", label: "About" },
  { id: "education", href: "/#education", label: "Education" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "skills", href: "/#skills", label: "Skills" },
  { id: "projects", href: "/#projects", label: "Projects" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [sheetOpen, setSheetOpen] = useState(false); // contact sheet
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const currentPath = location.pathname;
  const [activeId, setActiveId] = useState("");

  // Which section is on screen (only meaningful on the one-page home layout).
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      if (currentPath !== "/") return;
      let current = "";
      for (const link of navMenu) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= 140) current = link.id;
      }
      setActiveId(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPath]);

  // A link is "active" for the section on screen at "/", or by path on the older separate pages.
  const isActive = (link) =>
    currentPath === "/" ? activeId === link.id : currentPath === `/${link.id}`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b-2 border-stone-800 ${
        scrolled
          ? "bg-gradient-to-r from-rose-200 to-red-200 shadow-lg"
          : "bg-red-200"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-6 lg:px-8">
        
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-2xl text-stone-800 hover:text-white transition-colors duration-300"
            style={{ fontFamily: "satoshi-black" }}
          >
            &lt;Insyirah/&gt;
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex justify-end px-4 lg:px-12 flex-1 space-x-5 lg:space-x-9 text-stone-800 text-base"
          style={{ fontFamily: "satoshi-medium" }}
        >
          {navMenu.map((link) => (
            <Link
              to={link.href}
              key={link.href}
              className={`relative group transition-colors duration-300 ${
                isActive(link)
                  ? "text-white"
                  : "hover:text-white"
              }`}
            >
              {link.label}
              <span
                className={`absolute left-0 bottom-[-4px] h-[2px] bg-stone-800 transition-all duration-300 ${
                  isActive(link)
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Desktop Contact Button */}
        <div className="hidden md:block">
          <Button
            onClick={() => setSheetOpen(true)}
            className="bg-red-300 hover:bg-red-100 transition-all duration-300"
          >
            Contact Me
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-stone-800 hover:scale-110 transition-transform duration-200"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-b from-rose-200 to-red-200 border-t border-stone-800 px-6 py-4 space-y-4">
          {navMenu.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`block rounded p-2 transition ${
                isActive(link)
                  ? "bg-stone-800 text-white"
                  : "text-stone-800 hover:bg-stone-800 hover:text-white"
              }`}
              style={{ fontFamily: "satoshi-medium" }}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button
            onClick={() => {
              setSheetOpen(true);
              setIsOpen(false);
            }}
            className="w-full bg-red-300 hover:bg-red-100"
          >
            Contact Me
          </Button>
        </div>
      )}

      {/* Contact Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="bg-red-50 overflow-y-auto sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="text-2xl px-4 mt-10 text-stone-800" style={{fontFamily: 'satoshi-bold'}}>
              Get in Touch
            </SheetTitle>
          </SheetHeader>
          <div className="px-6 sm:px-8 pb-10 space-y-4" style={{ fontFamily: "satoshi-medium" }}>
            {/* Personal Email */}
            <div className="flex items-center gap-3">
              <MdEmail className="text-rose-500 shrink-0" size={20} />
              <a href="mailto:syirahali18@gmail.com" className="text-zinc-700 hover:text-rose-500 break-all">
                syirahali18@gmail.com
              </a>
            </div>

            {/* University Email */}
            <div className="flex items-center gap-3">
              <MdSchool className="text-rose-500 shrink-0" size={20} />
              <a href="mailto:b032410553@student.utem.edu.my" className="text-zinc-700 hover:text-rose-500 break-all">
                b032410553@student.utem.edu.my
              </a>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3">
              <MdLocationOn className="text-rose-500 shrink-0" size={20} />
              <span className="text-zinc-700">Penang, Malaysia</span>
            </div>

            {/* Availability */}
            <div className="flex items-center gap-3">
              <MdWork className="text-rose-500 shrink-0" size={20} />
              <span className="text-zinc-700">Open for Software Engineering / IT Internship</span>
            </div>

            {/* Contact form */}
            <div className="pt-6 mt-6 border-t border-rose-200">
              <ContactForm />
            </div>

            {/* Social Links */}
            <div className="pt-4 mt-8 border-t border-rose-200">
              <h4 className="text-stone-800 mb-3" style={{fontFamily: 'satoshi-bold'}}>Social Media</h4>
              <div className="flex gap-4">
                <a
                  href="https://github.com/syiranieee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white shadow hover:bg-rose-100 transition-colors"
                >
                  <FaGithub className="text-rose-500" size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/wan-nur-insyirah-31731b38a"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-full bg-white shadow hover:bg-rose-100 transition-colors"
                >
                  <FaLinkedin className="text-rose-500" size={20} />
                </a>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default Header
