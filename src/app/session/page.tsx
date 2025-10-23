"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Session() {
  const router = useRouter();
  const [studyMaterial, setStudyMaterial] = useState("");

  const handleAskAI = () => {
    if (studyMaterial.trim()) {
      // Store in sessionStorage for next page
      sessionStorage.setItem("studyMaterial", studyMaterial);
      router.push("/sessions");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black-800 mb-1">
            AI Study Buddy
          </h1>
          <p className="text-[#4c739a]">
            Paste your notes, articles, or any text to get instant answers.
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <textarea
            value={studyMaterial}
            onChange={(e) => setStudyMaterial(e.target.value)}
            placeholder="Paste your study material here..."
            className="form-input w-full h-64 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-500"
          />
        </div>
        <button
          onClick={handleAskAI}
          disabled={!studyMaterial.trim()}
          className="w-full mt-6 bg-blue-500 hover:bg-blue-600 cursor-pointer text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition flex items-center justify-center gap-2"
        >
          Ask AI
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
