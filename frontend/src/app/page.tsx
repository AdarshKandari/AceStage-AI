import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";
import Link from "next/link";

const features = [
  {
    icon: "📄",
    title: "AI Resume Analysis",
    description:
      "Upload your resume and get AI-powered insights into your skills, strengths, gaps, and role-specific improvement suggestions.",
    number: "01",
  },
  {
    icon: "🎯",
    title: "Personalized Mock Interviews",
    description:
      "Practice technical and HR interviews with personalized questions and follow-ups based on your resume and target role.",
    number: "02",
  },
  {
    icon: "📊",
    title: "Performance Tracking",
    description:
      "Review your interview history, understand your mistakes, explore improved answers, and track your preparation progress.",
    number: "03",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b1020]">
      <Navbar />

      <Hero />

      {/* Features section */}
      <section id="features" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
              Everything you need
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Your complete interview preparation toolkit
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              From understanding your resume to improving your interview
              performance, prepare with the support of AI.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.number}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                number={feature.number}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How it works section */}
      <section
        id="how-it-works"
        className="border-y border-white/10 bg-white/[0.02] px-6 py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
              Simple process
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Your journey to interview confidence
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Build Your Profile",
                description:
                  "Add your resume, target role, and experience level.",
              },
              {
                step: "02",
                title: "Practice with AI",
                description:
                  "Analyze your resume and take personalized mock interviews.",
              },
              {
                step: "03",
                title: "Learn and Improve",
                description:
                  "Review feedback, improve your answers, and track progress.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/10 text-lg font-bold text-violet-400">
                  {item.step}
                </div>

                <h3 className="mt-6 text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-600/20 to-indigo-600/10 px-6 py-16 text-center sm:px-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Your next interview deserves your best preparation.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Start building confidence with personalized interview
            preparation and AI-powered feedback.
          </p>

          <Link
            href="/signup"
            className="mt-8 inline-block rounded-lg bg-violet-600 px-7 py-3.5 font-semibold text-white transition hover:bg-violet-500"
          >
            Get Started →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
