import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const Dashboard = () => {
  return (
      <>
      <Navbar />
      <main className="min-h-screen bg-[#0b1020] text-white">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#080c18] p-6 md:flex md:flex-col">
          <Link href="/" className="text-2xl font-bold">
            AceStage<span className="text-violet-400"> AI</span>
          </Link>

          <p className="mt-12 mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
            Workspace
          </p>

          <nav className="space-y-2">
            <Link
              href="/dashboard"
              className="block rounded-lg bg-violet-600/15 px-4 py-3 text-sm font-medium text-violet-400"
            >
              Dashboard
            </Link>

            <Link
              href="#resume"
              className="block rounded-lg px-4 py-3 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              Resume Analysis
            </Link>

            <Link
              href="#interviews"
              className="block rounded-lg px-4 py-3 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              Mock Interviews
            </Link>

            <Link
              href="#history"
              className="block rounded-lg px-4 py-3 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              Interview History
            </Link>
          </nav>

          <div className="mt-auto rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-sm font-semibold">Ready to improve?</p>
            <p className="mt-2 text-xs leading-5 text-gray-400">
              Practice consistently and build your interview confidence.
            </p>
          </div>
        </aside>

        {/* Main content */}
        <section className="min-w-0 flex-1 p-6 sm:p-8 lg:p-10">

          {/* Header */}
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-400">Workspace / Dashboard</p>
              <h1 className="mt-2 text-3xl font-bold">
                Welcome back, Candidate!
              </h1>
              <p className="mt-2 text-gray-400">
                Here&apos;s an overview of your interview preparation.
              </p>
            </div>

            <Link
              href="/"
              className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:bg-white/5"
            >
              Back to Home
            </Link>
          </header>

          {/* Overview cards */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Resume Status",
                value: "Not Uploaded",
                detail: "Upload your resume to begin",
                icon: "📄",
              },
              {
                label: "Interviews",
                value: "00",
                detail: "Practice sessions completed",
                icon: "🎯",
              },
              {
                label: "Average Score",
                value: "—",
                detail: "Complete an interview first",
                icon: "📊",
              },
              {
                label: "Target Role",
                value: "Not Set",
                detail: "Choose your career goal",
                icon: "💼",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-400">{item.label}</p>
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <h2 className="mt-5 text-2xl font-bold">{item.value}</h2>
                <p className="mt-2 text-xs text-gray-500">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <section className="mt-12">
            <h2 className="text-xl font-semibold">Quick Actions</h2>
            <p className="mt-2 text-sm text-gray-400">
              Continue building your interview readiness.
            </p>

            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <div
                id="resume"
                className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-600/15 to-indigo-600/5 p-7"
              >
                <span className="text-3xl">📄</span>
                <h3 className="mt-5 text-xl font-semibold">
                  Analyze Your Resume
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Discover your strengths, skill gaps, and opportunities
                  to improve your resume for your target role.
                </p>
                <button
                  disabled
                  className="mt-6 rounded-lg bg-violet-600/50 px-5 py-3 text-sm font-semibold text-white/70 cursor-not-allowed"
                >
                  Coming Soon
                </button>
              </div>

              <div
                id="interviews"
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-7"
              >
                <span className="text-3xl">🎯</span>
                <h3 className="mt-5 text-xl font-semibold">
                  Start a Mock Interview
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Practice technical and HR questions with personalized
                  AI-powered interview sessions.
                </p>
                <button
                  disabled
                  className="mt-6 rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-gray-400 cursor-not-allowed"
                >
                  Coming Soon
                </button>
              </div>
            </div>
          </section>

          {/* Recent activity */}
          <section
            id="history"
            className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">Recent Activity</h2>
                <p className="mt-2 text-sm text-gray-400">
                  Your latest interview preparation activity.
                </p>
              </div>
              <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-400">
                Overview
              </span>
            </div>

            <div className="mt-8 py-10 text-center">
              <div className="text-4xl">📋</div>
              <h3 className="mt-4 font-medium">No activity yet</h3>
              <p className="mt-2 text-sm text-gray-500">
                Your resume analysis and interview history will appear here.
              </p>
            </div>
          </section>

        </section>
      </div>
          </main>
      <Footer />
    </>
  );
};

export default Dashboard;
