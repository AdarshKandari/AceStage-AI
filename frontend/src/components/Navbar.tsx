import Link from "next/link";

const Navbar = () => {
  return (
    <header className="w-full border-b border-white/10 bg-[#0b1020]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        {/* Brand */}
        <Link href="/" className="text-2xl font-bold tracking-tight text-white">
          AceStage<span className="text-violet-400"> AI</span>
        </Link>

        {/* Navigation links */}
        <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
          <Link href="/" className="transition hover:text-violet-400">
            Home
          </Link>
          <Link href="#features" className="transition hover:text-violet-400">
            Features
          </Link>
          <Link href="#how-it-works" className="transition hover:text-violet-400">
            How It Works
          </Link>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm font-medium text-gray-300 transition hover:text-white sm:block"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
