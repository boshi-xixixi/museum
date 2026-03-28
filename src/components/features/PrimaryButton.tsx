"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  className?: string;
}

export function PrimaryButton({
  children,
  onClick,
  type = "button",
  disabled = false,
  loading = false,
  loadingText = "馆长编目中...",
  className,
}: PrimaryButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.03 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      className={cn(
        "relative px-10 py-4 rounded-full font-medium tracking-widest",
        "border border-[var(--color-accent)] text-[var(--color-accent)]",
        "transition-all duration-300 ease-out",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "overflow-hidden group",
        className
      )}
    >
      <motion.div
        className="absolute inset-0 bg-[var(--color-accent)]"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
        style={{ opacity: 0 }}
      />

      <span
        className={cn(
          "absolute inset-0 bg-[var(--color-accent)] opacity-0",
          "group-hover:opacity-100 transition-opacity duration-500"
        )}
      />

      <span
        className={cn(
          "absolute inset-0 rounded-full",
          "shadow-[0_0_30px_rgba(212,168,83,0.4)]",
          "group-hover:shadow-[0_0_60px_rgba(212,168,83,0.6)]",
          "opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        )}
      />

      <motion.span
        className="absolute inset-0 rounded-full opacity-0"
        animate={{
          opacity: loading ? [0.3, 0.6, 0.3] : [0, 0, 0],
          scale: loading ? [1, 1.2, 1] : [1, 1, 1],
        }}
        transition={{ duration: 2, repeat: loading ? Infinity : 0 }}
        style={{
          background: "radial-gradient(circle, rgba(212,168,83,0.8) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-center gap-3">
        {loading ? (
          <>
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full"
            />
            <span className="animate-breathe">{loadingText}</span>
          </>
        ) : (
          <span className="group-hover:text-[var(--color-bg-primary)] transition-colors duration-300">
            {children}
          </span>
        )}
      </div>

      <span
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)",
        }}
      />
    </motion.button>
  );
}
