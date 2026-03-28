"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    id: "hero",
    title: "欢迎来到这里",
    content: "收藏永远不会发送出去的话",
    icon: "📮",
    target: "h1",
  },
  {
    id: "textarea",
    title: "写下你的信",
    content: "输入想说的话",
    icon: "✍️",
    target: "textarea",
  },
  {
    id: "submit",
    title: "提交收藏",
    content: "AI 变成独特馆藏",
    icon: "📦",
    target: "button",
  },
  {
    id: "moments",
    title: "碎碎念",
    content: "快速记录日常情绪",
    icon: "💬",
    target: 'a[href="/moments"]',
  },
  {
    id: "collections",
    title: "馆藏",
    content: "查看所有收藏",
    icon: "📚",
    target: 'a[href="/collections"]',
  },
];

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

export function GuideBubble({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);

  const step = STEPS[currentStep];
  const isLastStep = currentStep === STEPS.length - 1;

  useEffect(() => {
    const findTarget = () => {
      let element: Element | null = null;

      switch (step.target) {
        case "h1":
          element = document.querySelector("h1");
          break;
        case "textarea":
          element = document.querySelector("textarea");
          break;
        case "button":
          element = document.querySelector("button[class*='cursor-pointer']") ||
                    document.querySelector("button[class*='bg-']") ||
                    document.querySelector("button");
          break;
        case 'a[href="/moments"]':
          element = document.querySelector('a[href="/moments"]');
          break;
        case 'a[href="/collections"]':
          element = document.querySelector('a[href="/collections"]');
          break;
      }

      if (element) {
        const rect = element.getBoundingClientRect();
        setTargetRect(rect);
      }
    };

    findTarget();
  }, [currentStep, step.target]);

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const bubbleWidth = 220;
  const bubbleHeight = 100;
  const gap = 12;

  const getBubblePosition = () => {
    if (!targetRect) return { top: 0, left: 0 };

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let top = targetRect.bottom + gap + 20;
    let left = targetRect.left + targetRect.width / 2 - bubbleWidth / 2;

    if (top + bubbleHeight > viewportHeight - 20) {
      top = targetRect.top - bubbleHeight - gap - 20;
    }

    if (left < 20) left = 20;
    if (left + bubbleWidth > viewportWidth - 20) left = viewportWidth - bubbleWidth - 20;

    return { top, left };
  };

  const getArrowPosition = () => {
    if (!targetRect) return 0;
    const bubblePos = getBubblePosition();
    const targetCenter = targetRect.left + targetRect.width / 2;
    return targetCenter - bubblePos.left;
  };

  const bubblePos = getBubblePosition();
  const arrowLeft = getArrowPosition();

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      {targetRect && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute pointer-events-none"
          style={{
            top: targetRect.top - 4,
            left: targetRect.left - 4,
            width: targetRect.width + 8,
            height: targetRect.height + 8,
            borderRadius: 12,
            boxShadow: "0 0 0 2px var(--color-accent), 0 0 20px 4px rgba(212, 168, 83, 0.3)",
          }}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        className="absolute pointer-events-auto"
        style={{
          top: bubblePos.top,
          left: bubblePos.left,
          width: bubbleWidth,
        }}
      >
        <div
          className="bg-[var(--color-bg-elevated)] rounded-2xl shadow-2xl overflow-hidden"
          style={{
            boxShadow: "0 4px 24px rgba(0, 0, 0, 0.4), 0 0 0 1px var(--color-border)",
          }}
        >
          <div className="p-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "linear-gradient(135deg, var(--color-accent) 0%, rgba(212, 168, 83, 0.6) 100%)" }}
              >
                <span className="text-lg">{step.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4
                  className="text-sm font-medium text-[var(--color-text-primary)] mb-0.5"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {step.title}
                </h4>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {step.content}
                </p>
              </div>
            </div>
          </div>

          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ background: "var(--color-bg-card)", borderTop: "1px solid var(--color-border)" }}
          >
            <div className="flex gap-1">
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all",
                    i === currentStep
                      ? "bg-[var(--color-accent)]"
                      : "bg-[var(--color-border)]"
                  )}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                background: "linear-gradient(135deg, var(--color-accent) 0%, rgba(212, 168, 83, 0.8) 100%)",
                color: "var(--color-bg-primary)",
              }}
            >
              {isLastStep ? "完成" : "下一步"}
              {!isLastStep && <ChevronRight className="w-3 h-3" />}
            </button>
          </div>

          <div
            className="absolute w-4 h-4 rotate-45"
            style={{
              left: arrowLeft,
              transform: "translateX(-50%)",
              background: "var(--color-bg-elevated)",
              bottom: -8,
              boxShadow: "2px 2px 4px rgba(0, 0, 0, 0.1)",
            }}
          />
        </div>
      </motion.div>

      <button
        onClick={onComplete}
        className="absolute top-4 right-4 p-2 rounded-lg pointer-events-auto transition-colors"
        style={{ background: "var(--color-bg-elevated)", boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)" }}
      >
        <X className="w-4 h-4 text-[var(--color-text-muted)]" />
      </button>
    </div>
  );
}