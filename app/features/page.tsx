import Navbar from "@/components/Navbar";

const features = [
  {
    title: "AI-Powered Applications",
    desc: "Smart tools using OpenAI, automation systems, and AI agents.",
  },
  {
    title: "Scalable Backend Architecture",
    desc: "Node.js + MongoDB systems designed for production workloads.",
  },
  {
    title: "Modern Frontend UI",
    desc: "Responsive SaaS interfaces built with React and Tailwind CSS.",
  },
  {
    title: "Secure Authentication",
    desc: "Firebase authentication with secure session handling.",
  },
  {
    title: "API Integrations",
    desc: "Seamless integration with third-party APIs and services.",
  },
  {
    title: "Cloud Deployment Ready",
    desc: "Optimized for Vercel, Netlify, and cloud-based hosting.",
  },
];

export default function Features() {
  return (
    <div className="min-h-screen bg-white text-black">

      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-20">

        <h1 className="text-4xl font-bold text-center">
          Features We Build
        </h1>

        <p className="text-gray-600 text-center mt-4">
          Modern SaaS & AI solutions built for real-world scale
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {features.map((f, i) => (
            <div key={i} className="p-6 border rounded-xl hover:shadow-lg transition">

              <h3 className="text-xl font-semibold">{f.title}</h3>

              <p className="text-gray-600 mt-2">{f.desc}</p>

            </div>
          ))}

        </div>

      </main>

    </div>
  );
}