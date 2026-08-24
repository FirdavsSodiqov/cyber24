"use client";

import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "@/components/layout/Footer";


export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const isDark = theme === "dark";

  return (
    <div
      className={`h-screen w-full transition-colors duration-300 ${
        isDark ? "bg-[#08080D]" : "bg-[#F6F3FF]"
      }`}
    >
      <Navbar isDark={isDark} setTheme={setTheme} />
      a
      <br />
      a
      <br />
      a
      <br />
      a
      <br />
      a
      <br />
      a
      <br />
      a
      <br />
      a
      <Footer></Footer>
      
    </div>
  );
}
