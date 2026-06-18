import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-5 border-b bg-white">

      <h1 className="font-bold">VELSAKA TECH</h1>

      <div className="flex gap-6 text-sm text-gray-600">
        <Link href="/">Home</Link>
        <Link href="/features">Features</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>

    </nav>
  );
}