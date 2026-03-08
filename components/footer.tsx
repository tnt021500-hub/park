"use client";

export function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-border/50">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-muted-foreground text-sm">
          <span className="text-neon-purple">{"</"}</span>
          <span className="text-foreground">박태성</span>
          <span className="text-neon-purple">{">"}</span>
          <span className="mx-2">•</span>
          <span className="text-xs">카피바라처럼 평화롭게 살기</span>
        </p>
        <p className="text-muted-foreground/50 text-xs mt-2">
          © 2024
        </p>
      </div>
    </footer>
  );
}
