"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

interface AnimatedCounterProps {
  target: number | string;
  suffix?: string;
}

export default function AnimatedCounter({ target, suffix = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || started) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
          if (typeof target === "number") {
            const obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 2,
              ease: "power3.out",
              onUpdate: () => {
                el.textContent = Math.round(obj.val) + suffix;
              },
            });
          }
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, started]);

  if (typeof target === "string") {
    return <span ref={ref}>{target}</span>;
  }
  return <span ref={ref}>0{suffix}</span>;
}