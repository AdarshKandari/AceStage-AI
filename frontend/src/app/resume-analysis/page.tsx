import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ResumeAnalysisPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-bold">
            Resume Analysis
          </h1>

          <p className="mt-4 text-gray-400">
            Upload your resume to receive AI-powered feedback,
            identify improvement areas, and prepare for your
            next career opportunity.
          </p>

          <div className="mt-10 rounded-xl border border-gray-700 p-8">
            <h2 className="text-xl font-semibold">
              Resume Analysis Workspace
            </h2>

            <p className="mt-3 text-gray-400">
              Your resume analysis tools and feedback will
              appear here.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}