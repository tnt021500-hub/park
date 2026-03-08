"use client";

import { BookOpen, Target, Heart, Utensils } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const values = [
  {
    icon: BookOpen,
    title: "수학/영어 학원",
    description: "어머니의 '평균 점수' 미션을 완수하기 위해 열공 중!",
    color: "neon-purple",
  },
  {
    icon: Target,
    title: "인생의 목표",
    description: "대학교보다 중요한 건, 확실하게 돈 많이 벌고 행복하게 사는 것.",
    color: "neon-blue",
  },
  {
    icon: Heart,
    title: "최애 동물 - 카피바라 🦫",
    description: "세상에서 제일 느긋한 카피바라처럼 평화로운 삶을 지향해요.",
    color: "neon-cyan",
  },
  {
    icon: Utensils,
    title: "소확행",
    description: "친구들과 빡겜 한판 후 집에서 끓여 먹는 라면 한 그릇.",
    color: "neon-purple",
  },
];

export function ValueCards() {
  return (
    <section className="px-6 py-12">
      <h2 className="text-2xl font-bold text-center mb-8">
        <span className="text-muted-foreground">{"// "}</span>
        가치관과 취미
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
        {values.map((value, index) => (
          <Card
            key={index}
            className={`group relative overflow-hidden border-2 transition-all duration-300 hover:scale-[1.02] ${
              value.color === "neon-purple"
                ? "border-neon-purple/30 hover:border-neon-purple/60 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]"
                : value.color === "neon-blue"
                  ? "border-neon-blue/30 hover:border-neon-blue/60 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
                  : "border-neon-cyan/30 hover:border-neon-cyan/60 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]"
            }`}
          >
            {/* Glow effect on hover */}
            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                value.color === "neon-purple"
                  ? "bg-gradient-to-br from-neon-purple/5 to-transparent"
                  : value.color === "neon-blue"
                    ? "bg-gradient-to-br from-neon-blue/5 to-transparent"
                    : "bg-gradient-to-br from-neon-cyan/5 to-transparent"
              }`}
            />
            <CardHeader className="relative pb-2">
              <CardTitle className="flex items-center gap-3 text-lg">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    value.color === "neon-purple"
                      ? "bg-neon-purple/10"
                      : value.color === "neon-blue"
                        ? "bg-neon-blue/10"
                        : "bg-neon-cyan/10"
                  }`}
                >
                  <value.icon
                    className={`w-5 h-5 ${
                      value.color === "neon-purple"
                        ? "text-neon-purple"
                        : value.color === "neon-blue"
                          ? "text-neon-blue"
                          : "text-neon-cyan"
                    }`}
                  />
                </div>
                <span className="text-foreground">{value.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-muted-foreground text-sm leading-relaxed">
                {value.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
