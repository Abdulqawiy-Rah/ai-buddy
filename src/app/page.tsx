"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const handleSignupPage = () => {
    router.push("/signup");
  };
  return (
    <div className="container mx-auto py-4">
      <nav className="flex justify-between items-center">
        <div className="flex items-center gap-x-2">
          <svg
            className="w-[40] h-[40]"
            fill="#4285F4"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5v-2h2v2h-2zm2-4.5h-2V7h2v6z"></path>
          </svg>
          <h1 className="text-lg font-bold leading-tight tracking-[-0.015em] whitespace-nowrap">
            AI Study Buddy
          </h1>
        </div>

        <button
          onClick={handleSignupPage}
          className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#4285F4]/20 text-[#4285F4] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#4285F4]/30 transition-colors"
        >
          <span className="truncate">Sign In</span>
        </button>
      </nav>

      <div>
        {/* <Image src="" alt="" /> */}

        <h1 className="text-slate-800 tracking-tight text-3xl text-center sm:text-4xl md:text-5xl font-bold leading-tight pb-4">
          Welcome to Your AI Study Buddy
        </h1>
        <p className="text-slate-600 text-base sm:text-lg font-normal text-center leading-normal max-w-2xl mx-auto pb-8">
          Paste any text and get instant answers to your questions. Your
          personal AI tutor is here to help you understand your material.
        </p>
        <div className="flex px-4 py-3 justify-center">
          <button
            onClick={handleSignupPage}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-[#4285F4] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#4285F4]/90 transition-all duration-300 transform hover:scale-105"
          >
            <span className="truncate">Get Started</span>
          </button>
        </div>
      </div>
      <footer className="w-full max-w-6xl mx-auto px-6 sm:px-8 py-8 text-center text-xs text-slate-400">
        Built with ❤️ — AI Study Buddy
      </footer>
    </div>
  );
}
