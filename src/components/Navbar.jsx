import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow bg-white sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-blue-600">Tamim</h1>
      <ul className="flex gap-6 text-gray-700 font-medium">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/experience">Experience</Link></li>
        <li><Link href="/achievements">Achievements</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}
