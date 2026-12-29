import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0b1020] px-6 py-24 lg:px-8 lg:py-32">
      {/* Background decoration */}
      <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Hero content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
            <span className="h-2 w-2 rounded-full bg-violet-400" />
            Your AI-powered interview partner
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
            Prepare Smarter.
            <span className="block text-violet-400">
              Interview Better.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
            Turn interview preparation into a smarter experience.
            Analyze your resume, practice personalized mock interviews,
            and discover how to improve with AI-powered feedback.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/signup"
              className="rounded-lg bg-violet-600 px-7 py-3.5 font-semibold text-white transition hover:bg-violet-500"
            >
              Start Preparing Free →
            </Link>

            <Link
              href="#features"
              className="rounded-lg border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Features
            </Link>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Built for students and aspiring software professionals.
          </p>
        </div>

        {/* Visual preview */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-violet-950/30 sm:p-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <p className="text-sm text-gray-400">Your preparation overview</p>
              <h3 className="mt-1 text-xl font-semibold text-white">
                Interview Dashboard
              </h3>
            </div>
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-400">
              ● Active
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white/[0.06] p-4">
              <p className="text-sm text-gray-400">Resume Score</p>
              <p className="mt-2 text-3xl font-bold text-white">85%</p>
              <p className="mt-1 text-xs text-emerald-400">
                Ready to improve
              </p>
            </div>

            <div className="rounded-xl bg-white/[0.06] p-4">
              <p className="text-sm text-gray-400">Mock Interviews</p>
              <p className="mt-2 text-3xl font-bold text-white">12</p>
              <p className="mt-1 text-xs text-violet-400">
                Practice sessions
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-white/[0.06] p-5">
            <div className="flex items-center justify-between">
              <p className="font-medium text-white">Preparation progress</p>
              <p className="text-sm text-violet-400">75%</p>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-3/4 rounded-full bg-violet-500" />
            </div>
            <p className="mt-3 text-sm text-gray-400">
              Keep practicing. Every session brings you closer to your goal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
