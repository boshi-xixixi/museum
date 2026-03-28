"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    highlight: "hero",
    title: "欢迎来到「第七封信」",
    content: "这是一个收藏永远不会发送出去的话的地方。在这里，你可以写下那些想说却永远不会说出口的情感，给自己一个安放之处。",
    icon: "📮",
    position: "center" as const,
  },
  {
    highlight: "textarea",
    title: "写下你的第一封信",
    content: "在上方文本框中，写下那些堵在心里的情绪。可以是分手后想说的话，对已故亲人的思念，或者任何无法开口的情感。",
    icon: "✍️",
    position: "center" as const,
  },
  {
    highlight: "submit",
    title: "提交至博物馆",
    content: "点击按钮，你的信将被 AI 精心处理，变成一件独特的私人馆藏。",
    icon: "📦",
    position: "center" as const,
  },
  {
    highlight: "nav-moments",
    title: "也可以碎碎念",
    content: "不想写完整的长信？试试「碎碎念」功能——快速记录日常的小情绪、小感动，分类保存。",
    icon: "💬",
    position: "bottom" as const,
  },
  {
    highlight: "nav-collections",
    title: "查看你的馆藏",
    content: "所有你收藏的信件都会保存在这里，每一件都是你情绪档案的一部分。",
    icon: "📚",
    position: "bottom" as const,
  },
  {
    highlight: "complete",
    title: "开始你的情绪档案馆",
    content: "所有你写下的内容，只属于你自己。完全私密，安全放心。",
    icon: "🔒",
    position: "center" as const,
  },
];

interface GuideProps {
  onComplete: () => void;
}

export function Guide({ onComplete }: GuideProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const step = STEPS[currentStep];
  const isLastStep = currentStep === STEPS.length - 1;
  const isFirstStep = currentStep === 0;

  useEffect(() => {
    if (step.highlight === "center" || step.highlight === "complete") {
      setTargetRect(null);
      return;
    }

    const findTarget = () => {
      const targetId = step.highlight;
      let element: Element | null = null;

      if (targetId === "textarea") {
        element = document.querySelector("textarea");
      } else if (targetId === "submit") {
        element = document.querySelector("button[class*='bg-']");
      } else if (targetId === "nav-moments") {
        element = document.querySelector('a[href="/moments"]');
      } else if (targetId === "nav-collections") {
        element = document.querySelector('a[href="/collections"]');
      }

      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => {
          setTargetRect(element!.getBoundingClientRect());
        }, 300);
      }
    };

    findTarget();
  }, [currentStep, step.highlight]);

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <AnimatePresence>
      <motion.div
        ref={overlayRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100]"
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

        {targetRect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute pointer-events-none"
            style={{
              top: targetRect.top - 8,
              left: targetRect.left - 8,
              width: targetRect.width + 16,
              height: targetRect.height + 16,
              borderRadius: 12,
            }}
          >
            <div className="absolute inset-0 border-2 border-[var(--color-accent)] rounded-xl animate-pulse" />
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-[var(--color-accent)]" />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={cn(
            "absolute w-full max-w-md mx-4 bg-[var(--color-bg-elevated)] rounded-2xl border border-[var(--color-border)] shadow-2xl overflow-hidden",
            step.position === "center"
              ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              : "bottom-24 left-1/2 -translate-x-1/2"
          )}
        >
          <div className="absolute top-4 right-4">
            <button
              onClick={handleSkip}
              className="p-2 rounded-full hover:bg-[var(--color-bg-card)] transition-colors text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="p-8">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-2xl bg-[var(--color-accent)]/10">
              <span className="text-3xl">{step.icon}</span>
            </div>

            <h3
              className="text-xl text-center text-[var(--color-text-primary)] mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {step.title}
            </h3>

            <p className="text-center text-[var(--color-text-secondary)] leading-relaxed">
              {step.content}
            </p>

            <div className="flex items-center justify-center gap-2 mt-8">
              {STEPS.map((_, index) => (
                <div
                  key={index}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    index === currentStep
                      ? "w-6 bg-[var(--color-accent)]"
                      : "bg-[var(--color-border)]"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--color-border)] bg-[var(--color-bg-card)]/50">
            <button
              onClick={handlePrev}
              disabled={isFirstStep}
              className={cn(
                "flex items-center gap-1 px-4 py-2 rounded-full text-sm transition-colors",
                isFirstStep
                  ? "text-[var(--color-text-muted)] opacity-50 cursor-not-allowed"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              )}
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              上一步
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-2 rounded-full bg-[var(--color-accent)] text-[var(--color-bg-primary)] font-medium hover:bg-[var(--color-accent-hover)] transition-colors"
            >
              {isLastStep ? (
                <>
                  <Sparkles className="w-4 h-4" strokeWidth={1.5} />
                  开始使用
                </>
              ) : (
                <>
                  下一步
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const GUIDE_KEY = "seventh-letter-guide-completed";

export function useGuide() {
  const [showGuide, setShowGuide] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const completed = localStorage.getItem(GUIDE_KEY);
    if (!completed) {
      setShowGuide(true);
    }
  }, []);

  const completeGuide = () => {
    localStorage.setItem(GUIDE_KEY, "true");
    setShowGuide(false);
  };

  const resetGuide = () => {
    localStorage.removeItem(GUIDE_KEY);
    setShowGuide(true);
  };

  return { showGuide: mounted && showGuide, completeGuide, resetGuide };
}