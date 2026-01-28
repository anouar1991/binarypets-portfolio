import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-mono font-bold text-electric-cyan mb-4">
        404
      </h1>
      <h2 className="text-2xl font-sans text-white mb-6">
        Page Not Found
      </h2>
      <p className="text-gray-400 font-sans mb-8 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist. Our digital
        companions couldn&apos;t find it either.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-electric-cyan text-space-blue font-mono font-semibold rounded-lg hover:bg-electric-cyan/90 transition-all duration-200"
      >
        Return Home
      </Link>
    </div>
  );
}
