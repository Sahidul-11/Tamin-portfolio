"use client";

import Link from "next/link";
import { Mail, Phone, Download, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section
      className="min-h-[72vh] flex items-center lg:pt-20"
      aria-label="Hero section"
    >
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-indigo-600/20 border border-indigo-400/30 text-indigo-200 text-sm font-medium shadow-[0_0_12px_rgba(99,102,241,0.18)]">
                IT & Management Student
              </span>
              <span className="text-sm text-slate-300">
                Joint Organizing Secretary — International Affairs Office, DIU
              </span>
            </div>

           
             <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">Hi, I’m <span className="text-blue-600">Tamim Hossain</span></h1>

            <p className="max-w-2xl text-lg text-slate-300">
              Dynamic and motivated IT & Management student with a passion for
              solving real-world challenges. Seeking hands-on experience to
              leverage strong communication, organizational, and critical-thinking
              skills to make a meaningful impact in the IT field.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 items-center">
              <Link
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-indigo-600 text-white font-medium shadow-[0_10px_30px_rgba(99,102,241,0.22)] hover:bg-indigo-500 transition transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </Link>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-white/10 text-indigo-200 hover:bg-indigo-500/10 transition"
              >
                Contact Me
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Email + Phone */}
            <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm">
              <a
                href="mailto:thossain1034@gmail.com"
                className="inline-flex items-center gap-2 text-slate-200 hover:text-indigo-300"
              >
                <Mail className="w-4 h-4 text-indigo-300" />
                thossain1034@gmail.com
              </a>

              <a
                href="tel:+8801789509447"
                className="inline-flex items-center gap-2 text-slate-200 hover:text-indigo-300"
              >
                <Phone className="w-4 h-4 text-indigo-300" />
                +08801789509447
              </a>
            </div>
          </motion.div>

          {/* Right Card / Photo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-md shadow-[0_10px_30px_rgba(2,6,23,0.6)] flex flex-col items-center gap-4">

              {/* Photo with hover scale */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-600 shadow-lg"
              >
                <Image
                  src="/tamim.jpg" // place image in public folder
                  alt="Tamim Hossain"
                  fill
                  className="object-cover"
                />
              </motion.div>

              <div className="text-center">
                <h3 className="text-slate-100 font-semibold text-lg">Tamim Hossain</h3>
                <p className="text-sm text-slate-300">IT & Management Student — DIU</p>
              </div>

              <hr className="w-full border-white/10 my-3" />

              <div className="grid grid-cols-2 gap-4 text-sm w-full">
                <div>
                  <h4 className="text-xs text-slate-300 font-medium">Education</h4>
                  <p className="text-slate-200 text-sm">
                    B.Sc. in IT & Management — DIU (CGPA 3.87)
                  </p>
                </div>

                <div>
                  <h4 className="text-xs text-slate-300 font-medium">Skills</h4>
                  <p className="text-slate-200 text-sm">
                    C, Python, SQL, Canva, ChatGPT
                  </p>
                </div>

                <div>
                  <h4 className="text-xs text-slate-300 font-medium">Creative</h4>
                  <p className="text-slate-200 text-sm">
                    Photography, Video Editing
                  </p>
                </div>

                <div>
                  <h4 className="text-xs text-slate-300 font-medium">Leadership</h4>
                  <p className="text-slate-200 text-sm">
                    Event Management, Team Coordination
                  </p>
                </div>
              </div>

              <div className="mt-3 text-xs text-slate-400 text-center">
                Volunteer & roles include VIP-5 intern, DIU ITM Club coordinator, 
                Hult Prize branding team, social organization leader.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
