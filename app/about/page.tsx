import Navbar from "@/components/Navbar";

export default function About() {
  return (
    <div className="min-h-screen bg-white text-black">

      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-20">

        <h1 className="text-4xl font-bold text-center">
          About VELSAKA TECH
        </h1>

        <p className="text-gray-600 mt-8 text-lg text-center">
          VELSAKA TECH is a modern software initiative focused on building
          scalable SaaS platforms, AI-powered applications, and intelligent
          web systems for businesses and individuals.
        </p>

        <div className="mt-12 space-y-6 text-gray-700">

          <p>
            We focus on solving real-world problems using modern web technologies
            including React, Node.js, MongoDB, and AI APIs like OpenAI.
          </p>

          <p>
            Our goal is to create production-ready digital products that are
            fast, scalable, and user-friendly.
          </p>

          <p>
            We believe in building in public, shipping fast, and continuously
            improving based on real user feedback.
          </p>

        </div>

      </main>

    </div>
  );
}