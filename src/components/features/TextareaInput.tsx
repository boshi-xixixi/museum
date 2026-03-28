"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextareaInputProps {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function TextareaInput({
  value,
  onChange,
  maxLength = 2000,
  placeholder = "在这里写下那些无法送达的话...",
  disabled = false,
  className,
}: TextareaInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const charCount = value.length;
  const isNearLimit = charCount > maxLength * 0.9;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn("relative w-full", className)}
    >
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: isFocused ? 1 : 0,
            scale: isFocused ? 1 : 0.95,
          }}
          transition={{ duration: 0.5 }}
          className="absolute -inset-4 sm:-inset-8 rounded-2xl sm:rounded-3xl pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(212, 168, 83, 0.15) 0%, transparent 70%)",
            filter: "blur(15px)",
          }}
        />

        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          placeholder={placeholder}
          maxLength={maxLength}
          rows={6}
          className={cn(
            "w-full px-4 sm:px-8 py-6 sm:py-10 bg-transparent",
            "text-base sm:text-lg md:text-xl text-[var(--color-text-primary)] text-center",
            "placeholder:text-[var(--color-text-muted)]",
            "focus:outline-none resize-none",
            "transition-all duration-500"
          )}
          style={{
            fontFamily: "var(--font-body)",
            borderBottom: isFocused
              ? "2px solid var(--color-accent)"
              : "2px solid var(--color-border)",
          }}
        />

        <motion.div
          initial={false}
          animate={{
            opacity: isFocused ? 1 : 0,
            scaleX: isFocused ? 1 : 0,
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-center pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
            boxShadow: "0 0 15px var(--color-accent), 0 0 30px rgba(212, 168, 83, 0.5)",
          }}
        />

        {isFocused && (
          <>
            <motion.span
              animate={{
                x: [0, 6, 0],
                y: [0, -4, 0],
                opacity: [0.6, 0.2, 0.6],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-1 sm:-left-2 top-0 w-1 h-1 rounded-full hidden sm:block"
              style={{
                background: "var(--color-accent)",
                boxShadow: "0 0 10px var(--color-accent)",
              }}
            />
            <motion.span
              animate={{
                x: [0, -6, 0],
                y: [0, 6, 0],
                opacity: [0.4, 0.1, 0.4],
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -right-1 sm:-right-2 bottom-2 w-1 h-1 rounded-full hidden sm:block"
              style={{
                background: "var(--color-accent)",
                boxShadow: "0 0 10px var(--color-accent)",
              }}
            />
          </>
        )}
      </div>

      <div className="flex justify-end mt-2 sm:mt-4 px-2 sm:px-4">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className={cn(
            "text-xs sm:text-sm font-mono transition-colors duration-300",
            isNearLimit
              ? "text-[var(--color-error)]"
              : isFocused
              ? "text-[var(--color-accent)]"
              : "text-[var(--color-text-muted)]"
          )}
        >
          {charCount} / {maxLength}
        </motion.span>
      </div>
    </motion.div>
  );
}
