"use client";

import { cn } from "@/lib/utils";
import { EMOTION_TYPES, EmotionType } from "@/lib/utils";

interface EmotionBadgeProps {
  emotion: string;
  size?: "sm" | "md" | "lg";
  showDot?: boolean;
  className?: string;
}

export function EmotionBadge({
  emotion,
  size = "md",
  showDot = true,
  className,
}: EmotionBadgeProps) {
  const emotionConfig = EMOTION_TYPES[emotion as EmotionType] || {
    color: "#666666",
    label: emotion,
  };

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-1.5 text-base",
  };

  const dotSizes = {
    sm: "w-1.5 h-1.5",
    md: "w-2 h-2",
    lg: "w-2.5 h-2.5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        sizeClasses[size],
        className
      )}
      style={{
        backgroundColor: `${emotionConfig.color}20`,
        color: emotionConfig.color,
        border: `1px solid ${emotionConfig.color}40`,
      }}
    >
      {showDot && (
        <span
          className={cn("rounded-full", dotSizes[size])}
          style={{ backgroundColor: emotionConfig.color }}
        />
      )}
      {emotionConfig.label}
    </span>
  );
}
