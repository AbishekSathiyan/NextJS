"use client";

import { motion, Variants } from "framer-motion";
import {
  Brain,
  Server,
  Layout,
  Zap,
  Shield,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const features = [
  {
    title: "AI Integration",
    desc: "Build intelligent apps using OpenAI APIs and modern AI workflows.",
    icon: Brain,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Scalable Backend",
    desc: "Node.js + MongoDB architecture designed for production systems.",
    icon: Server,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Modern UI System",
    desc: "Beautiful interfaces using Tailwind CSS and responsive design.",
    icon: Layout,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "Fast Performance",
    desc: "Optimized Next.js architecture with server-side rendering.",
    icon: Zap,
    gradient: "from-orange-500 to-yellow-500",
  },
  {
    title: "Secure Auth",
    desc: "Firebase authentication with secure token-based sessions.",
    icon: Shield,
    gradient: "from-red-500 to-rose-500",
  },
  {
    title: "AI SaaS Ready",
    desc: "Ready to plug AI agents, chatbots, and automation tools.",
    icon: Sparkles,
    gradient: "from-indigo-500 to-purple-500",
  },
];

// ✅ FIXED VARIANTS (Type-safe)
const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const card: Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 14,
    },
  },
};

export default function Features() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-zinc-50 to-white text-black">

      <Navbar />

      <main className="px-8 py-20 max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold tracking-tight">
            Powerful Features
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Everything you need to build modern SaaS & AI products
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((f, i) => {
            const Icon = f.icon;

            return (
              <motion.div
                key={i}
                variants={card}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative p-6 rounded-2xl border border-gray-200 bg-white hover:shadow-2xl transition-all duration-300"
              >
                {/* Glow */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-20 blur-2xl transition duration-700 bg-gradient-to-r ${f.gradient}`}
                />

                <div className="relative z-10">

                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-r ${f.gradient}`}
                  >
                    <Icon className="w-6 h-6 text-white" strokeWidth={1.8} />
                  </div>

                  <h3 className="text-xl font-semibold">
                    {f.title}
                  </h3>

                  <p className="text-gray-600 mt-2 leading-relaxed">
                    {f.desc}
                  </p>

                  <div className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r from-transparent via-current to-transparent opacity-30" />

                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </main>
    </div>
  );
}