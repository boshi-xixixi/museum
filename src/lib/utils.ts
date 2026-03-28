import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function generateCatalogId(count: number): string {
  const year = new Date().getFullYear();
  const num = String(count + 1).padStart(4, "0");
  return `M-${year}-${num}`;
}

export const EMOTION_TYPES = {
  眷恋: { color: "#8b7355", label: "眷恋" },
  释然: { color: "#6b8e7a", label: "释然" },
  遗憾: { color: "#7a6f8b", label: "遗憾" },
  决绝: { color: "#8b6b6b", label: "决绝" },
  感恩: { color: "#8b8b6b", label: "感恩" },
  追忆: { color: "#6b7a8b", label: "追忆" },
  沉默: { color: "#5a5a6b", label: "沉默" },
  隐秘: { color: "#4a4a5a", label: "隐秘" },
  期待: { color: "#9b8b7b", label: "期待" },
  怅惘: { color: "#7b8b9b", label: "怅惘" },
} as const;

export type EmotionType = keyof typeof EMOTION_TYPES;
