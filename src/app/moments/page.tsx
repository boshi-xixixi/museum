"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { StarryBackground } from "@/components/layout/StarryBackground";
import { Send, Heart, Flame, Unlock, Sparkles, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface MomentItem {
  id: string;
  content: string;
  category: string;
  emotion: string | null;
  createdAt: string;
}

const CATEGORIES = [
  { id: "gratitude", name: "感恩的事", icon: Heart, color: "#22c55e" },
  { id: "remembrance", name: "怀念的人", icon: Flame, color: "#f59e0b" },
  { id: "letting_go", name: "放下的事", icon: Unlock, color: "#8b5cf6" },
  { id: "random", name: "此刻心情", icon: Sparkles, color: "#ec4899" },
];

export default function MomentsPage() {
  const [moments, setMoments] = useState<MomentItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [inputText, setInputText] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMoments();
  }, []);

  const fetchMoments = async () => {
    try {
      const res = await fetch("/api/moments");
      const data = await res.json();
      if (data.success) {
        setMoments(data.data.items);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!inputText.trim() || !activeCategory) return;

    setSending(true);
    try {
      const category = CATEGORIES.find((c) => c.id === activeCategory);
      const res = await fetch("/api/moments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: inputText.trim(),
          category: category?.name || activeCategory,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMoments([data.data, ...moments]);
        setInputText("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/moments/${id}`, { method: "DELETE" });
      setMoments(moments.filter((m) => m.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredMoments = activeCategory
    ? moments.filter((m) => m.category === CATEGORIES.find((c) => c.id === activeCategory)?.name)
    : moments;

  return (
    <main className="min-h-screen">
      <StarryBackground />
      <NavigationBar />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1
              className="text-3xl text-[var(--color-text-primary)] mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              情绪碎碎念
            </h1>
            <p className="text-[var(--color-text-muted)]">
              记录那些想要说出口的瞬间
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex flex-wrap gap-2 justify-center">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() =>
                      setActiveCategory(activeCategory === cat.id ? null : cat.id)
                    }
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-300",
                      activeCategory === cat.id
                        ? "bg-[var(--color-accent)] text-[var(--color-bg-primary)]"
                        : "bg-[var(--color-bg-card)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]"
                    )}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} style={{ color: activeCategory === cat.id ? "inherit" : cat.color }} />
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  activeCategory
                    ? "此刻你在想什么..."
                    : "先选择一个情绪类别吧"
                }
                disabled={!activeCategory || sending}
                className={cn(
                  "w-full h-32 p-4 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl",
                  "text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]",
                  "resize-none focus:outline-none focus:border-[var(--color-accent)] transition-colors",
                  "!activeCategory && opacity-50"
                )}
              />
              <button
                onClick={handleSend}
                disabled={!inputText.trim() || !activeCategory || sending}
                className={cn(
                  "absolute bottom-4 right-4 p-3 rounded-full transition-all duration-300",
                  inputText.trim() && activeCategory
                    ? "bg-[var(--color-accent)] text-[var(--color-bg-primary)] hover:scale-105"
                    : "bg-[var(--color-border)] text-[var(--color-text-muted)]"
                )}
              >
                {sending ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <Send className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
          </motion.div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredMoments.map((moment, index) => {
                const cat = CATEGORIES.find((c) => c.name === moment.category);
                const Icon = cat?.icon || Sparkles;
                return (
                  <motion.div
                    key={moment.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-5 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl relative group"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: `${cat?.color}20` }}
                      >
                        <Icon
                          className="w-4 h-4"
                          strokeWidth={1.5}
                          style={{ color: cat?.color }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[var(--color-text-primary)] leading-relaxed">
                          {moment.content}
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)] mt-2 font-mono">
                          {new Date(moment.createdAt).toLocaleDateString("zh-CN", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete(moment.id)}
                        className="opacity-0 group-hover:opacity-100 p-2 text-[var(--color-text-muted)] hover:text-[var(--color-error)] transition-all"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {!loading && filteredMoments.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--color-bg-card)] flex items-center justify-center">
                  <Sparkles
                    className="w-8 h-8 text-[var(--color-text-muted)]"
                    strokeWidth={1}
                  />
                </div>
                <p className="text-[var(--color-text-muted)]">
                  {activeCategory ? "还没有碎碎念，写下你的第一句吧" : "选择一个情绪类别开始记录"}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}