import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white/70 backdrop-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <h1 className="font-bold text-xl text-green-700">E-Recycle</h1>

        <div className="flex gap-6 text-sm">
          <Link href="/" className="text-green-600 text-md">Home</Link>
          <Link href="/why-recycle" className="text-green-600 text-md">Why</Link>
          <Link href="/how-to-recycle" className="text-green-600 text-md">How</Link>
        </div>
      </div>
    </nav>
  );
}
