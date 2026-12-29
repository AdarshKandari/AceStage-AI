import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MockInterviewPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-bold">
            AI Mock Interview
          </h1>

          <p className="mt-4 text-gray-400">
            Practice realistic interview questions, improve
            your communication, and build confidence with
            AI-assisted interview preparation.
          </p>

          <div className="mt-10 rounded-xl border border-gray-700 p-8">
            <h2 className="text-xl font-semibold">
              Mock Interview Workspace
            </h2>

            <p className="mt-3 text-gray-400">
              Your interview questions, responses, and
              performance feedback will appear here.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}