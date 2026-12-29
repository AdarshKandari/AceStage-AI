import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#080c18] px-6 py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        {/* Brand */}
        <div>
          <Link href="/" className="text-xl font-bold text-white">
            AceStage<span className="text-violet-400"> AI</span>
          </Link>
          <p className="mt-2 text-sm text-gray-500">
            Prepare smarter. Interview better.
          </p>
        </div>

        {/* Footer links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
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
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} AceStage AI. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
