"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, Heart, Key, Lock, ArrowRight } from "lucide-react";
import { synthEngine } from "@/utils/synthAudio";

export default function LoginPage() {
  const router = useRouter();
  const [passcode, setPasscode] = useState("");
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleUnlock = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsUnlocking(true);
    synthEngine.playSparkle();

    setTimeout(() => {
      synthEngine.playMoonChime();
      router.push("/");
    }, 800);
  };

  return (
    <main
      className="relative w-screen h-screen overflow-hidden bg-midnight-950 text-white select-none flex items-center justify-center p-6"
      style={{
        backgroundColor: "#030712",
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
      }}
    >
      {/* Background Starlight & Ambient Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-amber-200 shadow-[0_0_20px_#FDE68A] animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-2.5 h-2.5 rounded-full bg-cyan-200 shadow-[0_0_15px_#38BDF8] animate-ping" />
        <div className="absolute bottom-1/4 right-1/4 w-2 h-2 rounded-full bg-amber-100 shadow-[0_0_12px_#FDE68A]" />
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(245, 158, 11, 0.25) 0%, rgba(56, 189, 248, 0.15) 50%, transparent 75%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* Romantic Golden Login Vault Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md p-8 rounded-3xl bg-midnight-900/80 border-2 border-amber-400/50 shadow-[0_0_50px_rgba(245,158,11,0.4)] backdrop-blur-2xl flex flex-col items-center text-center gap-6"
      >
        {/* Aladdin & Jasmine Artwork Thumbnail */}
        <div className="relative group">
          <div
            className="absolute -inset-3 rounded-2xl pointer-events-none opacity-70"
            style={{
              background: "radial-gradient(circle, rgba(56, 189, 248, 0.5) 0%, rgba(245, 158, 11, 0.3) 50%, transparent 75%)",
              filter: "blur(16px)",
            }}
          />
          <div className="relative w-28 h-28 rounded-2xl overflow-hidden border border-amber-400/60 shadow-lg">
            <Image
              src="/images/do_you_trust_me.jpg"
              alt="Aladdin: Do you trust me?"
              width={140}
              height={140}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-2 text-amber-300 text-xs tracking-[0.25em] uppercase font-cinzel">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Secret Royal Gate</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <h1 className="text-2xl md:text-3xl font-cinzel font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]">
            WELCOME, MY JASMINE
          </h1>
          <p className="text-xs text-slate-300 font-serif italic">
            “Every story has a secret entrance…”
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleUnlock} className="w-full space-y-4">
          <div className="relative flex items-center">
            <Key className="absolute left-4 w-4 h-4 text-amber-400/80 pointer-events-none" />
            <input
              type="text"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Secret passcode (optional)"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-midnight-950/80 border border-amber-400/40 text-amber-100 placeholder-amber-200/40 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 transition-all font-sans"
            />
          </div>

          <button
            type="submit"
            disabled={isUnlocking}
            className="w-full group relative flex items-center justify-center gap-3 py-3.5 px-6 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-midnight-950 font-semibold text-sm shadow-[0_0_25px_rgba(245,158,11,0.6)] hover:shadow-[0_0_40px_rgba(245,158,11,0.85)] hover:scale-[1.02] active:scale-95 transition-all duration-300 disabled:opacity-75"
          >
            <span className="font-sans tracking-wide">
              {isUnlocking ? "Opening Palace Gates..." : "Enter Jasmine’s Palace ✨"}
            </span>
            <ArrowRight className="w-4 h-4 text-midnight-950 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        {/* Tribute Footer */}
        <div className="text-xs text-amber-300/80 font-serif italic flex items-center gap-1.5 pt-1">
          <span>Dedicated to My Jasmine</span>
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
        </div>
      </motion.div>
    </main>
  );
}
