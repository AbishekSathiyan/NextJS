import Navbar from "@/components/Navbar";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white text-black">

      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-20 text-center">

        <h1 className="text-4xl font-bold">
          Contact Us
        </h1>

        <p className="text-gray-600 mt-4">
          Reach out for collaborations, SaaS projects, or AI solutions
        </p>

        <div className="mt-12 space-y-6 text-lg">

          <p>
            📧 Email: velsakatech@gmail.com
          </p>

          <p>
            📍 Location: Remote / India / UAE
          </p>

          <p>
            💼 Business: SaaS • AI Products • Web Development
          </p>

          <p>
            🚀 Status: Open for collaborations & startup partnerships
          </p>

        </div>

      </main>

    </div>
  );
}