"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { StarryBackground } from "@/components/layout/StarryBackground";
import { EmotionBadge } from "@/components/features/EmotionBadge";
import { PrimaryButton } from "@/components/features/PrimaryButton";
import { ArrowLeft, Download, Archive, RotateCcw } from "lucide-react";

interface CollectionData {
  title: string;
  emotionType: string;
  curatorNote: string;
  catalogId: string;
  closingLine: string;
  originalText?: string;
}

export default function ResultPage() {
  const [collection, setCollection] = useState<CollectionData | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [saveWithOriginal, setSaveWithOriginal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [animStep, setAnimStep] = useState(0);
  const router = useRouter();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const data = sessionStorage.getItem("currentCollection");
    if (!data) {
      router.push("/");
      return;
    }
    setCollection(JSON.parse(data));

    const timers = [
      setTimeout(() => setAnimStep(1), 200),
      setTimeout(() => setAnimStep(2), 600),
      setTimeout(() => setAnimStep(3), 1000),
      setTimeout(() => setAnimStep(4), 1400),
    ];

    return () => timers.forEach(clearTimeout);
  }, [router]);

  const handleSave = async () => {
    if (!collection) return;

    setSaving(true);
    try {
      const response = await fetch("/api/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: collection.title,
          emotionType: collection.emotionType,
          curatorNote: collection.curatorNote,
          catalogId: collection.catalogId,
          closingLine: collection.closingLine,
          originalText: collection.originalText,
          saveMode: saveWithOriginal ? "with_original" : "summary_only",
        }),
      });

      const data = await response.json();
      if (data.success) {
        setSaved(true);
        setTimeout(() => setShowModal(false), 1500);
      }
    } catch {
      console.error("Save error");
    } finally {
      setSaving(false);
    }
  };

  const handleExport = () => {
    if (!cardRef.current || !collection) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 600;

    ctx.fillStyle = "#0a0a0f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(212, 168, 83, 0.3)";
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);
    ctx.strokeRect(50, 50, canvas.width - 100, canvas.height - 100);

    ctx.fillStyle = "#d4a853";
    ctx.font = "32px serif";
    ctx.textAlign = "center";
    ctx.fillText(`「${collection.title}」`, canvas.width / 2, 150);

    ctx.fillStyle = "#9a9590";
    ctx.font = "18px monospace";
    ctx.fillText(`情绪流派：${collection.emotionType}`, canvas.width / 2, 220);
    ctx.fillText(`馆藏编号：${collection.catalogId}`, canvas.width / 2, 260);

    ctx.fillStyle = "#9a9590";
    ctx.font = "italic 16px serif";
    const lines = collection.curatorNote.split("");
    const charsPerLine = 30;
    for (let i = 0; i < lines.length; i += charsPerLine) {
      ctx.fillText(
        `"${lines.slice(i, i + charsPerLine).join("")}"`,
        canvas.width / 2,
        340 + Math.floor(i / charsPerLine) * 30
      );
    }

    ctx.fillStyle = "#5a5850";
    ctx.font = "14px monospace";
    ctx.fillText(collection.closingLine, canvas.width / 2, 520);

    const link = document.createElement("a");
    link.download = `${collection.catalogId}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleRestart = () => {
    sessionStorage.removeItem("currentCollection");
    router.push("/");
  };

  if (!collection) {
    return (
      <main className="min-h-screen">
        <NavigationBar />
        <div className="pt-32 flex items-center justify-center">
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[var(--color-text-muted)]"
          >
            加载中...
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen relative">
      <StarryBackground />
      <NavigationBar />

      <div className="pt-24 pb-20 px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-2xl mx-auto"
        >
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onClick={handleRestart}
            className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>返回首页</span>
          </motion.button>

          <div
            ref={cardRef}
            className="relative p-10 md:p-14 bg-[var(--color-bg-card)] rounded-lg"
          >
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[var(--color-accent)]/40" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[var(--color-accent)]/40" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[var(--color-accent)]/40" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[var(--color-accent)]/40" />

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={animStep >= 1 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <span
                  className="text-sm font-mono text-[var(--color-text-muted)] tracking-widest"
                >
                  {collection.catalogId}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={animStep >= 2 ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8 }}
                className="text-3xl md:text-4xl text-center text-[var(--color-text-primary)] tracking-wide"
                style={{ fontFamily: "var(--font-display)" }}
              >
                「{collection.title}」
              </motion.h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={animStep >= 2 ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex justify-center"
              >
                <EmotionBadge emotion={collection.emotionType} size="lg" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={animStep >= 3 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="absolute left-0 right-0 top-1/2 h-px bg-[var(--color-border)]" />
                <div className="relative flex justify-center">
                  <span className="px-4 bg-[var(--color-bg-card)] text-[var(--color-text-muted)]">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 3v18M3 12h18" />
                    </svg>
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={animStep >= 3 ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-center space-y-4"
              >
                <p
                  className="text-lg md:text-xl text-[var(--color-text-secondary)] italic leading-relaxed px-4"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {collection.curatorNote}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={animStep >= 4 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="text-center pt-4"
              >
                <p
                  className="text-sm text-[var(--color-text-muted)] font-mono tracking-wider"
                >
                  {collection.closingLine}
                </p>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={animStep >= 4 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
          >
            <PrimaryButton onClick={() => setShowModal(true)}>
              <span className="flex items-center gap-2">
                <Archive className="w-4 h-4" strokeWidth={1.5} />
                保存馆藏
              </span>
            </PrimaryButton>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleExport}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-300"
            >
              <Download className="w-4 h-4" strokeWidth={1.5} />
              导出图片
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRestart}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-300"
            >
              <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
              重新开始
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
            onClick={() => !saving && setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[var(--color-bg-elevated)] rounded-xl p-8 border border-[var(--color-border)]"
            >
              <h3
                className="text-xl text-[var(--color-text-primary)] mb-6 text-center"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {saved ? "已保存" : "保存馆藏"}
              </h3>

              {saved ? (
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--color-success)]/20 flex items-center justify-center"
                  >
                    <svg className="w-8 h-8 text-[var(--color-success)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </motion.div>
                  <p className="text-[var(--color-text-secondary)]">
                    馆藏已保存至您的博物馆
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="space-y-4 mb-8">
                    <label 
                      className="flex items-center justify-between p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border)] cursor-pointer hover:border-[var(--color-border-hover)] transition-colors"
                      onClick={() => setSaveWithOriginal(false)}
                    >
                      <div>
                        <p className="text-[var(--color-text-primary)]">仅保存摘要</p>
                        <p className="text-sm text-[var(--color-text-muted)]">
                          不保存原始内容（推荐）
                        </p>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 transition-colors ${
                          !saveWithOriginal
                            ? "border-[var(--color-accent)] bg-[var(--color-accent)]"
                            : "border-[var(--color-text-muted)]"
                        }`}
                      >
                        {!saveWithOriginal && (
                          <svg className="w-full h-full text-[var(--color-bg-primary)]" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="12" cy="12" r="6" />
                          </svg>
                        )}
                      </div>
                    </label>

                    <label 
                      className="flex items-center justify-between p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border)] cursor-pointer hover:border-[var(--color-border-hover)] transition-colors"
                      onClick={() => setSaveWithOriginal(true)}
                    >
                      <div>
                        <p className="text-[var(--color-text-primary)]">保存原文</p>
                        <p className="text-sm text-[var(--color-text-muted)]">
                          同时保存原始内容
                        </p>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 transition-colors ${
                          saveWithOriginal
                            ? "border-[var(--color-accent)] bg-[var(--color-accent)]"
                            : "border-[var(--color-text-muted)]"
                        }`}
                      >
                        {saveWithOriginal && (
                          <svg className="w-full h-full text-[var(--color-bg-primary)]" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="12" cy="12" r="6" />
                          </svg>
                        )}
                      </div>
                    </label>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setShowModal(false)}
                      disabled={saving}
                      className="flex-1 px-6 py-3 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-muted)] transition-colors disabled:opacity-50"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="flex-1 px-6 py-3 rounded-full bg-[var(--color-accent)] text-[var(--color-bg-primary)] font-medium hover:bg-[var(--color-accent-hover)] transition-colors disabled:opacity-50"
                    >
                      {saving ? "保存中..." : "确认保存"}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
