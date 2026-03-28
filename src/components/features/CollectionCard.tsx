"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EmotionBadge } from "./EmotionBadge";
import { Collection } from "@/types";

interface CollectionCardProps {
  collection: Collection & { hasOriginal?: boolean };
  index?: number;
  onClick?: () => void;
}

export function CollectionCard({ collection, index = 0, onClick }: CollectionCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={cn(
        "relative p-8 rounded-lg cursor-pointer",
        "bg-[var(--color-bg-card)]",
        "border border-[var(--color-border)]",
        "transition-all duration-300",
        "hover:border-[var(--color-border-hover)]",
        "hover:shadow-[0_0_30px_rgba(212,168,83,0.15)]"
      )}
    >
      <div
        className="absolute top-3 left-3 w-4 h-4 border-l border-t border-[var(--color-accent)]/30"
        style={{ opacity: 0.5 }}
      />
      <div
        className="absolute top-3 right-3 w-4 h-4 border-r border-t border-[var(--color-accent)]/30"
        style={{ opacity: 0.5 }}
      />
      <div
        className="absolute bottom-3 left-3 w-4 h-4 border-l border-b border-[var(--color-accent)]/30"
        style={{ opacity: 0.5 }}
      />
      <div
        className="absolute bottom-3 right-3 w-4 h-4 border-r border-b border-[var(--color-accent)]/30"
        style={{ opacity: 0.5 }}
      />

      <div className="space-y-4">
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 + index * 0.1 }}
          className="text-2xl text-[var(--color-text-primary)] tracking-wide"
          style={{ fontFamily: "var(--font-display)" }}
        >
          「{collection.title}」
        </motion.h3>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 + index * 0.1 }}
          className="flex items-center gap-4"
        >
          <EmotionBadge emotion={collection.emotionType} size="sm" />
          <span
            className="text-sm font-mono text-[var(--color-text-muted)]"
          >
            {collection.catalogId}
          </span>
          {collection.hasOriginal && (
            <span className="text-xs px-2 py-0.5 rounded bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
              含原文
            </span>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 + index * 0.1 }}
          className="text-sm text-[var(--color-text-secondary)] italic leading-relaxed"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {collection.curatorNote?.slice(0, 60)}
          {(collection.curatorNote?.length || 0) > 60 && "..."}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 + index * 0.1 }}
          className="text-xs text-[var(--color-text-muted)] font-mono"
        >
          {new Date(collection.createdAt).toLocaleDateString("zh-CN", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </motion.p>
      </div>
    </motion.article>
  );
}
