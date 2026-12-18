import { motion, useReducedMotion } from "framer-motion";
import type { ElementType, ReactNode, CSSProperties } from "react";

// Shared easing for the whole upgrade: cubic-bezier(.22,1,.36,1)
export const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  as?: "div" | "section" | "article" | "p" | "span" | "h2" | "li" | "figure";
  className?: string;
  style?: CSSProperties;
  delay?: number;
  distance?: number;
};

/**
 * Fades + rises its content into view once, when scrolled to.
 * With reduced motion on, it only fades.
 */
export const Reveal = ({
  children,
  as = "div",
  className,
  style,
  delay = 0,
  distance = 38,
}: RevealProps) => {
  const reduce = useReducedMotion();
  const Tag = motion[as] as ElementType;
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y: reduce ? 0 : distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduce ? 0.6 : 1.2, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
