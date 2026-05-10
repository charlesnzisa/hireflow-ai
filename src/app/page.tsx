"use client";

import { useState } from "react";

const exampleRoles = [
  "Customer Success Manager",
  "Software Engineer",
  "Product Manager",
  "Sales Executive",
];

type InterviewKit = {
  questions: string[];
  traits: string[];
  evaluationAreas: string[];
};

export default function Home() {
  const [jobTitle, setJobTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [kit, setKit] = useState<InterviewKit | null>(null);
  const [error, setError] = useState("");

  async function generateInterviewKit() {
    const cleanJobTitle = jobTitle.trim();

    if (!cleanJobTitle) {
      setError("Please enter a job title.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setKit(null);

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ jobTitle: cleanJobTitle }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate interview kit");
      }

      setKit(data);
    } catch (err) {
      console.error(err);
      setError("Could not generate the interview kit. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center rounded-full bg-white border border-gray-200 px-4 py-2 text-sm text-gray-600 mb-5">
            AI hiring assistant prototype
          </div>

          <h1 className="text-5xl font-bold tracking-tight text-gray-900 mb-4">
            HireFlow AI
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Generate thoughtful interview questions, candidate traits, and
            evaluation areas for any role in seconds.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-3xl shadow-xl p-8">
          <input
            type="text"
            placeholder="e.g. Customer Success Manager"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="w-full border border-gray-300 bg-white px-5 py-4 rounded-2xl text-lg outline-none focus:ring-2 focus:ring-black"
          />

          <div className="flex flex-wrap gap-3 my-6">
            {exampleRoles.map((role) => (
              <button
                key={role}
                onClick={() => setJobTitle(role)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition"
              >
                {role}
              </button>
            ))}
          </div>

          <button
            onClick={generateInterviewKit}
            disabled={loading}
            className="w-full bg-black text-white py-4 rounded-2xl font-medium text-lg transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Generating interview kit..." : "Generate Interview Kit"}
          </button>

          {loading && (
            <div className="mt-8 space-y-4">
              <div className="h-5 w-48 bg-gray-200 rounded animate-pulse" />
              <div className="h-24 bg-gray-100 rounded-2xl animate-pulse" />
              <div className="h-24 bg-gray-100 rounded-2xl animate-pulse" />
              <div className="h-24 bg-gray-100 rounded-2xl animate-pulse" />
            </div>
          )}

          {error && (
            <p className="mt-4 text-sm text-red-600">
              {error}
            </p>
          )}

          {kit && (
            <div className="mt-10 space-y-10">
              <section>
                <h2 className="text-2xl font-semibold mb-5">
                  Interview Questions
                </h2>

                <div className="space-y-4">
                  {kit.questions.map((question, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 border border-gray-200 rounded-2xl p-5"
                    >
                      <p className="text-sm font-semibold text-gray-500 mb-2">
                        Question {index + 1}
                      </p>
                      <p className="text-gray-800 leading-relaxed">
                        {question}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-5">
                  Candidate Traits
                </h2>

                <div className="flex flex-wrap gap-3">
                  {kit.traits.map((trait, index) => (
                    <span
                      key={index}
                      className="bg-black text-white px-4 py-2 rounded-full text-sm"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-5">
                  Evaluation Areas
                </h2>

                <div className="grid md:grid-cols-3 gap-4">
                  {kit.evaluationAreas.map((area, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 border border-gray-200 rounded-2xl p-5"
                    >
                      <p className="font-medium text-gray-800">
                        {area}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}