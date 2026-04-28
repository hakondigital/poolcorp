"use client";

import { motion, type Variants, type HTMLMotionProps } from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "none";

const offsetFor = (d: Direction) => {
  switch (d) {
    case "up": return { y: 18, x: 0 };
    case "down": return { y: -18, x: 0 };
    case "left": return { y: 0, x: 18 };
    case "right": return { y: 0, x: -18 };
    default: return { y: 0, x: 0 };
  }
};

export function Reveal({
  as = "div",
  direction = "up",
  delay = 0,
  duration = 0.55,
  amount = 0.2,
  once = true,
  className,
  children,
  ...rest
}: {
  as?: "div" | "section" | "article" | "li" | "span" | "header" | "h2" | "h3" | "p";
  direction?: Direction;
  delay?: number;
  duration?: number;
  amount?: number;
  once?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<HTMLMotionProps<"div">, "ref" | "children">) {
  const { x, y } = offsetFor(direction);
  const variants: Variants = {
    hidden: { opacity: 0, x, y },
    visible: { opacity: 1, x: 0, y: 0 },
  };
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export function StaggerGroup({
  className,
  delayChildren = 0.05,
  staggerChildren = 0.08,
  amount = 0.15,
  once = true,
  children,
}: {
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
  amount?: number;
  once?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: { transition: { delayChildren, staggerChildren } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  as = "div",
  direction = "up",
  className,
  children,
  duration = 0.5,
}: {
  as?: "div" | "li" | "article" | "figure" | "section" | "span";
  direction?: Direction;
  className?: string;
  children: React.ReactNode;
  duration?: number;
}) {
  const { x, y } = offsetFor(direction);
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      variants={{
        hidden: { opacity: 0, x, y },
        visible: { opacity: 1, x: 0, y: 0 },
      }}
      transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}
