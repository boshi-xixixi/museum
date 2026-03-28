"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Archive, TrendingUp, Download } from "lucide-react";
import { Stats } from "@/types";
import { cn } from "@/lib/utils";

export default function StatsPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/stats");
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error("Fetch stats error:", error);
    } finally {
      setLoading(false);
    }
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

  return (
    <main className="min-h-screen">
      <NavigationBar />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1
              className="text-3xl text-[var(--color-text-primary)] mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              个人数据看板
            </h1>
            <p className="text-[var(--color-text-muted)]">
              匿名聚合的数据统计
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-accent)]/10 flex items-center justify-center">
                  <Archive className="w-5 h-5 text-[var(--color-accent)]" strokeWidth={1.5} />
                </div>
                <span className="text-sm text-[var(--color-text-muted)]">
                  总馆藏数
                </span>
              </div>
              <p
                className="text-4xl text-[var(--color-text-primary)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stats?.totalCollections || 0}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-success)]/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[var(--color-success)]" strokeWidth={1.5} />
                </div>
                <span className="text-sm text-[var(--color-text-muted)]">
                  本月新增
                </span>
              </div>
              <p
                className="text-4xl text-[var(--color-text-primary)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stats?.monthlyNew || 0}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-accent)]/10 flex items-center justify-center">
                  <Download className="w-5 h-5 text-[var(--color-accent)]" strokeWidth={1.5} />
                </div>
                <span className="text-sm text-[var(--color-text-muted)]">
                  导出次数
                </span>
              </div>
              <p
                className="text-4xl text-[var(--color-text-primary)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stats?.totalExports || 0}
              </p>
            </motion.div>
          </div>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)] mb-8"
          >
            <h2 className="text-lg text-[var(--color-text-primary)] mb-6">
              情绪分布
            </h2>

            {stats?.emotionDistribution && stats.emotionDistribution.length > 0 ? (
              <div className="space-y-4">
                {stats.emotionDistribution.map((item, index) => (
                  <div key={item.emotionType}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[var(--color-text-secondary)]">
                        {item.emotionType}
                      </span>
                      <span className="text-sm text-[var(--color-text-muted)] font-mono">
                        {item.percentage}%
                      </span>
                    </div>
                    <div className="h-2 bg-[var(--color-bg-secondary)] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                        className="h-full bg-[var(--color-accent)] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[var(--color-text-muted)] text-center py-8">
                暂无数据
              </p>
            )}
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-6 bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)]"
          >
            <h2 className="text-lg text-[var(--color-text-primary)] mb-6">
              近 7 天归档趋势
            </h2>

            {stats?.weeklyTrend && stats.weeklyTrend.length > 0 ? (
              <div className="flex items-end justify-between gap-2 h-40">
                {stats.weeklyTrend.map((item, index) => {
                  const maxCount = Math.max(...stats.weeklyTrend.map((i) => i.count), 1);
                  const height = (item.count / maxCount) * 100;

                  return (
                    <div
                      key={item.date}
                      className="flex-1 flex flex-col items-center gap-2"
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${Math.max(height, 4)}%` }}
                        transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                        className="w-full bg-[var(--color-accent)]/30 rounded-t relative group"
                      >
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                          className="absolute bottom-0 w-full bg-[var(--color-accent)] rounded-t"
                        />
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-[var(--color-text-muted)] font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                          {item.count}
                        </span>
                      </motion.div>
                      <span className="text-xs text-[var(--color-text-muted)] font-mono">
                        {item.date}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-[var(--color-text-muted)] text-center py-8">
                暂无数据
              </p>
            )}
          </motion.section>
        </div>
      </div>
    </main>
  );
}
