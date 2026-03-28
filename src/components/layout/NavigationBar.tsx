"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Home, Settings, Archive, BarChart3, MessageCircle } from "lucide-react";

export function NavigationBar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[var(--color-bg-primary)]/80 border-b border-[var(--color-border)]"
    >
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-sm font-mono text-[var(--color-text-muted)] tracking-wider"
          >
            <span className="text-[var(--color-accent)]">M</span>USEUM
          </motion.div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-display text-[var(--color-text-primary)] tracking-widest hidden sm:block"
            style={{ fontFamily: "var(--font-display)" }}
            suppressHydrationWarning
          >
            第七封信
          </motion.span>
        </Link>

        <div className="flex items-center gap-1">
          <NavLink href="/" isActive={isActive("/")}>
            <Home className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">首页</span>
          </NavLink>
          <NavLink href="/moments" isActive={isActive("/moments")}>
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">碎碎念</span>
          </NavLink>
          <NavLink href="/collections" isActive={isActive("/collections")}>
            <Archive className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">馆藏</span>
          </NavLink>
          <NavLink href="/stats" isActive={isActive("/stats")}>
            <BarChart3 className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">数据</span>
          </NavLink>
          <NavLink href="/settings" isActive={isActive("/settings")}>
            <Settings className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">配置</span>
          </NavLink>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({
  href,
  isActive,
  children,
}: {
  href: string;
  isActive: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-300",
        "hover:text-[var(--color-accent)]",
        isActive
          ? "text-[var(--color-accent)] bg-[var(--color-accent)]/10"
          : "text-[var(--color-text-secondary)]"
      )}
    >
      {children}
    </Link>
  );
}
