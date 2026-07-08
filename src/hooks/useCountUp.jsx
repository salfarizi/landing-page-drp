import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

export default function useCountUp(value, { once = true, margin = "-80px" } = {}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const step = Math.max(1, Math.floor(end / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return { count, ref };
}

export function AnimatedCount({ value, suffix }) {
  const { count, ref } = useCountUp(value);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}
