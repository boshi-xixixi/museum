"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { CollectionCard } from "@/components/features/CollectionCard";
import { Search, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { Collection } from "@/types";

export default function CollectionsPage() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [keyword, setKeyword] = useState("");
  const [emotionFilter, setEmotionFilter] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetchCollections();
  }, [page, keyword, emotionFilter]);

  const fetchCollections = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "12",
      });
      if (keyword) params.set("keyword", keyword);
      if (emotionFilter) params.set("emotionType", emotionFilter);

      const response = await fetch(`/api/collections?${params}`);
      const data = await response.json();

      if (data.success) {
        setCollections(data.data.items);
        setTotalPages(data.data.pagination.totalPages);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value: string) => {
    setKeyword(value);
    setPage(1);
  };

  const emotions = [
    "全部",
    "眷恋",
    "释然",
    "遗憾",
    "决绝",
    "感恩",
    "追忆",
    "沉默",
    "隐秘",
    "期待",
    "怅惘",
  ];

  return (
    <main className="min-h-screen">
      <NavigationBar />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1
              className="text-3xl text-[var(--color-text-primary)] mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              我的馆藏
            </h1>
            <p className="text-[var(--color-text-muted)]">
              共 {collections.length} 件馆藏
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 mb-8"
          >
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]"
                strokeWidth={1.5}
              />
              <input
                type="text"
                value={keyword}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="搜索馆藏..."
                className="w-full pl-11 pr-4 py-3 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
              />
            </div>

            <div className="relative">
              <Filter
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]"
                strokeWidth={1.5}
              />
              <select
                value={emotionFilter}
                onChange={(e) => {
                  setEmotionFilter(e.target.value === "全部" ? "" : e.target.value);
                  setPage(1);
                }}
                className="w-full sm:w-40 pl-11 pr-8 py-3 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] appearance-none cursor-pointer focus:outline-none focus:border-[var(--color-accent)] transition-colors"
              >
                {emotions.map((emotion) => (
                  <option key={emotion} value={emotion}>
                    {emotion}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  className="h-48 bg-[var(--color-bg-card)] rounded-lg animate-pulse"
                />
              ))}
            </div>
          ) : collections.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--color-bg-card)] flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-[var(--color-text-muted)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1}
                >
                  <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
                  <path d="M12 3v4M8 7h8" />
                </svg>
              </div>
              <h3
                className="text-xl text-[var(--color-text-primary)] mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                暂无馆藏
              </h3>
              <p className="text-[var(--color-text-muted)] mb-8">
                写下那些无法送达的话，让它们成为你的私人馆藏
              </p>
              <button
                onClick={() => router.push("/")}
                className="px-6 py-3 rounded-full border border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-bg-primary)] transition-all duration-300"
              >
                前往创作
              </button>
            </motion.div>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {collections.map((collection, index) => (
                  <CollectionCard
                    key={collection.id}
                    collection={collection}
                    index={index}
                    onClick={() =>
                      router.push(`/collections/${collection.id}`)
                    }
                  />
                ))}
              </motion.div>

              {totalPages > 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center justify-center gap-4 mt-12"
                >
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="p-2 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors disabled:opacity-30"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <span className="text-[var(--color-text-muted)] font-mono">
                    {page} / {totalPages}
                  </span>

                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="p-2 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors disabled:opacity-30"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
