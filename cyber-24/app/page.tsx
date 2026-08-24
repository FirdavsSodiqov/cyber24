"use client";

import { useState } from "react";
import Link from "next/link";
import { MdOutlineLightMode } from "react-icons/md";
import { MdOutlineNightlight } from "react-icons/md";

export default function Home() {
  const [language, setLanguage] = useState("uz");
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const isDark = theme === "dark";
  const languages = [
    { code: "en", label: "English", native: "English" },
    { code: "uz", label: "Uzbek", native: "O'zbekcha" },
    { code: "ru", label: "Russian", native: "Russian" },
  ];
  const selectedLanguage =
    languages.find((item) => item.code === language) ?? languages[1];

  return (
    <div
      className={`h-screen w-full transition-colors duration-300 ${
        isDark ? "bg-[#08080D]" : "bg-[#F6F3FF]"
      }`}
    >
      <header className="flex items-center justify-center">
        <div
          className={`fixed left-1/2 top-8 z-50 w-[90%] -translate-x-1/2 rounded-[30px] border p-4 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-[40px] transition-colors duration-300 ${
            isDark
              ? "border-[rgba(139,92,246,0.18)] bg-[rgba(17,17,26,0.72)]"
              : "border-[rgba(139,92,246,0.22)] bg-[rgba(255,255,255,0.76)]"
          }`}
        >
          <nav className="flex items-center justify-between px-[10px] py-[15px]">

            {/* Logo */}
            <p
              className={`cursor-pointer text-xl font-semibold tracking-wide transition-colors duration-300 hover:text-[#C084FC] ${
                isDark ? "text-[#F5F3FF]" : "text-[#171324]"
              }`}
            >
              Cyber 24
            </p>

            {/* Navigation */}
            <ol className="flex items-center gap-[25px]">

              {/* Bosh sahifa */}
              <Link
                href="/"
                className="group relative rounded-lg px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:bg-[rgba(139,92,246,0.08)]"
              >
                <span className="relative z-10 text-[#A9A5B8] transition-colors duration-300 group-hover:text-[#A855F7]">
                  Bosh sahifa
                </span>

                <span className="absolute bottom-1 left-4 right-4 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#8B5CF6] to-[#C084FC] shadow-[0_0_10px_rgba(168,85,247,0.45)] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>

              {/* Biz haqimizda */}
              <Link
                href="/about"
                className="group relative rounded-lg px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:bg-[rgba(139,92,246,0.08)]"
              >
                <span className="relative z-10 text-[#A9A5B8] transition-colors duration-300 group-hover:text-[#A855F7]">
                  Biz haqimizda
                </span>

                <span className="absolute bottom-1 left-4 right-4 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#8B5CF6] to-[#C084FC] shadow-[0_0_10px_rgba(168,85,247,0.45)] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>

              {/* Hamkorlarga */}
              <Link
                href="/partners"
                className="group relative rounded-lg px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:bg-[rgba(139,92,246,0.08)]"
              >
                <span className="relative z-10 text-[#A9A5B8] transition-colors duration-300 group-hover:text-[#A855F7]">
                  Hamkorlarga
                </span>

                <span className="absolute bottom-1 left-4 right-4 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#8B5CF6] to-[#C084FC] shadow-[0_0_10px_rgba(168,85,247,0.45)] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>

              {/* Biz bilan bog'laning */}
              <Link
                href="/contact"
                className="group relative rounded-lg px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:bg-[rgba(139,92,246,0.08)]"
              >
                <span className="relative z-10 text-[#A9A5B8] transition-colors duration-300 group-hover:text-[#A855F7]">
                  Biz bilan bog'laning
                </span>

                <span className="absolute bottom-1 left-4 right-4 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#8B5CF6] to-[#C084FC] shadow-[0_0_10px_rgba(168,85,247,0.45)] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>

            </ol>

            {/* Right side */}
            <ol className="flex items-center gap-3">
              <li className="relative">
                <button
                  type="button"
                  onClick={() => setIsLanguageOpen((current) => !current)}
                  aria-label="Tilni tanlash"
                  aria-expanded={isLanguageOpen}
                  className={`flex h-10 min-w-[82px] cursor-pointer items-center justify-between gap-2 rounded-full border px-4 text-sm font-semibold uppercase outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#A855F7]/40 ${
                    isDark
                      ? "border-[rgba(139,92,246,0.24)] bg-[rgba(255,255,255,0.06)] text-[#F5F3FF] hover:border-[#A855F7]/50"
                      : "border-[rgba(139,92,246,0.26)] bg-[rgba(255,255,255,0.78)] text-[#241E38] hover:border-[#8B5CF6]/55"
                  }`}
                >
                  <span>{selectedLanguage.code}</span>
                  <span
                    className={`text-xs transition-transform duration-300 ${
                      isLanguageOpen ? "rotate-180" : ""
                    }`}
                  >
                    v
                  </span>
                </button>

                {isLanguageOpen && (
                  <div
                    className={`absolute right-0 top-full z-50 mt-3 min-w-[220px] rounded-xl border p-1 shadow-xl backdrop-blur-[30px] ${
                      isDark
                        ? "border-white/10 bg-[#14131F]/95"
                        : "border-[#8B5CF6]/20 bg-white/95"
                    }`}
                  >
                    {languages.map((item) => {
                      const isSelected = item.code === language;

                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => {
                            setLanguage(item.code);
                            setIsLanguageOpen(false);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-all duration-150 ${
                            isSelected
                              ? "border-[#8B5CF6]/40 bg-[#8B5CF6]/15"
                              : "border-transparent hover:bg-[#8B5CF6]/10"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`text-sm font-semibold uppercase ${
                                isDark ? "text-[#F5F3FF]" : "text-[#241E38]"
                              }`}
                            >
                              {item.code}
                            </span>
                            <span className="flex flex-col">
                              <span
                                className={`text-sm font-medium ${
                                  isDark ? "text-[#F5F3FF]" : "text-[#241E38]"
                                }`}
                              >
                                {item.native}
                              </span>
                              <span
                                className={`text-xs ${
                                  isDark ? "text-[#A9A5B8]" : "text-[#6D6680]"
                                }`}
                              >
                                {item.label}
                              </span>
                            </span>
                          </span>
                          {isSelected && (
                            <span
                              aria-label="Tanlangan"
                              className="text-base font-semibold text-[#A855F7]"
                            >
                              ✓
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  aria-label={isDark ? "Light mode" : "Dark mode"}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border text-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]/40 ${
                    isDark
                      ? "border-[rgba(139,92,246,0.24)] bg-[rgba(255,255,255,0.06)] text-[#F5F3FF] hover:border-[#A855F7]/50 hover:text-[#C084FC]"
                      : "border-[rgba(139,92,246,0.26)] bg-[rgba(255,255,255,0.78)] text-[#241E38] hover:border-[#8B5CF6]/55 hover:text-[#8B5CF6]"
                  }`}
                >
                  {isDark ? <MdOutlineLightMode /> : <MdOutlineNightlight />}
                </button>
              </li>
            </ol>

          </nav>
        </div>
      </header>
    </div>
  );
}
