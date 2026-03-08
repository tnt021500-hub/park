"use client";

import { Instagram, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Socials() {
  return (
    <section className="px-6 py-10">
      <div className="max-w-md mx-auto text-center">
        <a
          href="https://www.instagram.com/tnt.tsung?igsh=MWRwbGxudHM4eXQ2aQ%3D%3D&utm_source=qr"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-block"
        >
          <Button
            size="lg"
            className="relative overflow-hidden bg-gradient-to-r from-neon-purple via-pink-500 to-orange-400 text-white border-0 px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]"
          >
            <span className="flex items-center gap-3">
              <Instagram className="w-6 h-6" />
              @tnt.tsung 팔로우하기
              <ExternalLink className="w-4 h-4 opacity-70" />
            </span>
          </Button>
        </a>
      </div>
    </section>
  );
}
