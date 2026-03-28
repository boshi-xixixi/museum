"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { EmotionBadge } from "@/components/features/EmotionBadge";
import { ArrowLeft, Download, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CollectionDetail {
  id: string;
  title: string;
  emotionType: string;
  curatorNote: string;
  catalogId: string;
  closingLine: string;
  originalText: string | null;
  saveMode: string;
  exportedCount: number;
  createdAt: string;
  hasOriginal: boolean;
}

export default function CollectionDetailPage() {
  const [collection, setCollection] = useState<CollectionDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [animStep, setAnimStep] = useState(0);
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    fetchCollection();
  }, [params.id]);

  useEffect(() => {
    if (collection) {
      const timers = [
        setTimeout(() => setAnimStep(1), 200),
        setTimeout(() => setAnimStep(2), 500),
        setTimeout(() => setAnimStep(3), 800),
        setTimeout(() => setAnimStep(4), 1100),
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [collection]);

  const fetchCollection = async () => {
    try {
      const response = await fetch(`/api/collections/${params.id}`);
      const data = await response.json();
      if (data.success) {
        setCollection(data.data);
      } else {
        router.push("/collections");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      router.push("/collections");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!collection) return;

    setDeleting(true);
    try {
      const response = await fetch(`/api/collections/${collection.id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (data.success) {
        router.push("/collections");
      }
    } catch (error) {
      console.error("Delete error:", error);
    } finally {
      setDeleting(false);
    }
  };

  const handleExport = () => {
    if (!collection) return;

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
    const noteLines = collection.curatorNote.match(/.{1,30}/g) || [];
    noteLines.forEach((line, i) => {
      ctx.fillText(`"${line}"`, canvas.width / 2, 340 + i * 30);
    });

    ctx.fillStyle = "#5a5850";
    ctx.font = "14px monospace";
    ctx.fillText(collection.closingLine, canvas.width / 2, 520);

    const link = document.createElement("a");
    link.download = `${collection.catalogId}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  if (loading) {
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

  if (!collection) {
    return null;
  }

  return (
    <main className="min-h-screen">
      <NavigationBar />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            onClick={() => router.push("/collections")}
            className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>返回馆藏列表</span>
          </motion.button>

          <div className="relative p-10 md:p-14 bg-[var(--color-bg-card)] rounded-lg">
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
                <span className="text-sm font-mono text-[var(--color-text-muted)] tracking-widest">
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
                <p className="text-sm text-[var(--color-text-muted)] font-mono tracking-wider">
                  {collection.closingLine}
                </p>
              </motion.div>

              {collection.hasOriginal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={animStep >= 4 ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="pt-4 border-t border-[var(--color-border)]"
                >
                  <p className="text-xs text-[var(--color-text-muted)] mb-2">原始内容</p>
                  <p
                    className="text-sm text-[var(--color-text-secondary)] italic leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {collection.originalText}
                  </p>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0 }}
                animate={animStep >= 4 ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="pt-4 text-center"
              >
                <p className="text-xs text-[var(--color-text-muted)] font-mono">
                  入馆日期：{new Date(collection.createdAt).toLocaleDateString("zh-CN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={animStep >= 4 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
          >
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
              onClick={() => setShowDeleteConfirm(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--color-error)]/30 text-[var(--color-error)] hover:bg-[var(--color-error)]/10 transition-all duration-300"
            >
              <Trash2 className="w-4 h-4" strokeWidth={1.5} />
              删除馆藏
            </motion.button>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
            onClick={() => !deleting && setShowDeleteConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[var(--color-bg-elevated)] rounded-xl p-8 border border-[var(--color-border)]"
            >
              <h3
                className="text-xl text-[var(--color-text-primary)] mb-4 text-center"
                style={{ fontFamily: "var(--font-display)" }}
              >
                确认删除
              </h3>
              <p className="text-[var(--color-text-secondary)] text-center mb-8">
                确定要删除这件馆藏吗？此操作不可撤销。
              </p>

              <div className="flex gap-4">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={deleting}
                  className="flex-1 px-6 py-3 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-muted)] transition-colors disabled:opacity-50"
                >
                  取消
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex-1 px-6 py-3 rounded-full bg-[var(--color-error)] text-white font-medium hover:bg-[var(--color-error)]/90 transition-colors disabled:opacity-50"
                >
                  {deleting ? "删除中..." : "确认删除"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
