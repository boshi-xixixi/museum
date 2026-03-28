"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { TextareaInput } from "@/components/features/TextareaInput";
import { PrimaryButton } from "@/components/features/PrimaryButton";
import { StarryBackground, FloatingOrbs } from "@/components/layout/StarryBackground";
import { Lock, Sparkles } from "lucide-react";
import { GuideBubble, useGuide } from "@/components/features/GuideBubble";

const HERO_TITLE = "第七封信";

export default function HomePage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { showGuide, completeGuide } = useGuide();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim() }),
      });

      const data = await response.json();

      if (!data.success) {
        setError(data.error?.message || "生成失败");
        setLoading(false);
        return;
      }

      sessionStorage.setItem(
        "currentCollection",
        JSON.stringify({ ...data.data, originalText: text.trim() })
      );
      router.push("/result");
    } catch {
      setError("网络错误，请稍后重试");
      setLoading(false);
    }
  };

  if (!mounted) {
    return (
      <main className="h-screen bg-[var(--color-bg-primary)] flex items-center justify-center">
        <div className="text-[var(--color-accent)] text-2xl" style={{ fontFamily: "var(--font-display)" }}>
          {HERO_TITLE}
        </div>
      </main>
    );
  }

  return (
    <main className="h-screen relative overflow-hidden">
      <StarryBackground />
      <FloatingOrbs />

      <NavigationBar />

      <div className="h-full flex flex-col justify-center px-4 sm:px-6 relative z-10">
        <div className="max-w-2xl mx-auto w-full space-y-6 sm:space-y-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center space-y-3 sm:space-y-4"
          >
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[var(--color-accent)] tracking-[0.15em] sm:tracking-[0.2em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {HERO_TITLE}
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-20 sm:w-32 h-px mx-auto"
              style={{
                background: "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
              }}
            />

            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-sm sm:text-base md:text-lg text-[var(--color-text-secondary)] tracking-wider"
              style={{ fontFamily: "var(--font-body)" }}
            >
              收藏那些永远不会发送出去的话
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-[var(--color-accent)] animate-pulse" />
              <span className="text-xs sm:text-sm text-[var(--color-text-muted)]">
                每一段情感都值得被温柔以待
              </span>
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-[var(--color-accent)] animate-pulse" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="relative">
              <div
                className="absolute -inset-4 sm:-inset-8 rounded-2xl sm:rounded-3xl opacity-20 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse at center, var(--color-accent) 0%, transparent 70%)",
                  filter: "blur(20px)",
                }}
              />

              <TextareaInput
                value={text}
                onChange={setText}
                disabled={loading}
                maxLength={2000}
                placeholder="在这里写下那些无法送达的话..."
              />
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-[var(--color-error)] text-xs sm:text-sm"
              >
                {error}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="flex justify-center"
            >
              <PrimaryButton
                onClick={handleSubmit}
                loading={loading}
                disabled={!text.trim()}
                loadingText="馆长编目中..."
              >
                提 交 至 博 物 馆
              </PrimaryButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.6 }}
              className="flex items-center justify-center gap-2 text-[var(--color-text-muted)] text-xs sm:text-sm"
            >
              <Lock className="w-3 h-3 sm:w-4 sm:h-4" strokeWidth={1.5} />
              <span>你的话只属于你自己</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 h-px z-20">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="h-full"
          style={{
            background: "linear-gradient(90deg, transparent 0%, var(--color-accent) 50%, transparent 100%)",
            opacity: 0.3,
          }}
        />
      </div>

      {showGuide && <GuideBubble onComplete={completeGuide} />}
    </main>
  );
}
