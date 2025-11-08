import React from 'react'
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 py-20 max-w-6xl mx-auto">
      <div className="flex-1 space-y-4">
        <h1 className="text-4xl font-bold">Hi, I’m <span className="text-blue-600">Tamim Hossain</span></h1>
        <p className="text-lg text-gray-600">
          IT & Management student passionate about leadership, technology, and global collaboration.
        </p>
        <div className="flex gap-4 mt-6">
          <a href="/Tamim_Hossain_CV.pdf" download className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700">Download CV</a>
          <a href="/contact" className="border border-blue-600 text-blue-600 px-5 py-2 rounded-md hover:bg-blue-50">Contact Me</a>
        </div>
      </div>
      <div className="flex-1 mt-10 md:mt-0 flex justify-center">
        <Image src="/profile.jpg" alt="Tamim Hossain" width={250} height={250} className="rounded-full shadow-lg" />
      </div>
    </section>
  );
}
