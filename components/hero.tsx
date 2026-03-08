"use client";

import { Sword } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center px-6 py-16 text-center overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-purple/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-neon-blue/20 rounded-full blur-3xl" />
      </div>

      {/* Profile image */}
      <div className="relative mb-6">
        <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-blue p-[3px]">
          <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center overflow-hidden">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EC%B9%B4%ED%94%BC%EB%B0%94%EB%9D%BC1-Xon8IEIKK2K2ULfqt4jpV94kfGkC6L.png"
              alt="카피바라"
              width={160}
              height={160}
              className="w-full h-full object-contain p-2"
            />
          </div>
        </div>
      </div>

      {/* Main headline */}
      <h1 className="relative text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight text-balance">
        <span className="bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-blue bg-clip-text text-transparent">
          행복을 설계하는 게이머,
        </span>
        <br />
        <span className="text-foreground">박태성입니다</span>
      </h1>

      {/* Subtitle with info */}
      <p className="relative text-muted-foreground text-base sm:text-lg mb-8 flex flex-wrap items-center justify-center gap-2">
        <span>13년생 중학생</span>
        <span className="text-neon-purple">|</span>
        <span className="flex items-center gap-1">
          학원 퀘스트 수행 중 <Sword className="w-4 h-4 text-neon-cyan" />
        </span>
      </p>

      {/* Decorative gaming elements */}
      <div className="flex gap-4 text-xs text-muted-foreground">
        <span className="px-3 py-1 rounded-full border border-neon-purple/30 bg-neon-purple/5">
          레벨 13
        </span>
        <span className="px-3 py-1 rounded-full border border-neon-blue/30 bg-neon-blue/5">
          상태: 접속 중
        </span>
      </div>
    </section>
  );
}
