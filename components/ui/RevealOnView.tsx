"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type RevealVariant =
  | "fade-up"
  | "fade-float"
  | "fade"
  | "scale-in"
  | "slide-left"
  | "slide-right";

const VARIANT_STATES: Record<RevealVariant, { hidden: string; visible: string }> = {
  "fade-up": {
    hidden: "translate-y-8 opacity-0",
    visible: "translate-y-0 opacity-100",
  },
  "fade-float": {
    hidden: "-translate-y-2 opacity-0",
    visible: "translate-y-0 opacity-100",
  },
  fade: {
    hidden: "opacity-0",
    visible: "opacity-100",
  },
  "scale-in": {
    hidden: "scale-95 opacity-0",
    visible: "scale-100 opacity-100",
  },
  "slide-left": {
    hidden: "translate-x-12 opacity-0",
    visible: "translate-x-0 opacity-100",
  },
  "slide-right": {
    hidden: "-translate-x-12 opacity-0",
    visible: "translate-x-0 opacity-100",
  },
};

export interface RevealOnViewProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  durationMs?: number;
  className?: string;
  /** Override kelas opacity/transform saat visible, contoh "opacity-10" untuk fade parsial */
  visibleClassName?: string;
}

export function RevealOnView({
  children,
  variant = "fade-up",
  delayMs = 0,
  durationMs = 800,
  className,
  visibleClassName,
}: RevealOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const { hidden, visible } = VARIANT_STATES[variant];

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:transition-none",
        isVisible ? (visibleClassName ?? visible) : hidden,
        className,
      )}
      style={{
        transitionDuration: `${durationMs}ms`,
        transitionDelay: `${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}
