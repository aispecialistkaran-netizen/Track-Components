"use client";

import { useEffect, useState } from "react";

const words = [
  "Precision Components",
  "Industrial Excellence",
  "Global Manufacturing",
  "Advanced Engineering"
];

export function TypingHeading() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor effect
  useEffect(() => {
    const timeout2 = setTimeout(() => setBlink((prev) => !prev), 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (reverse ? -1 : 1));
      },
      reverse ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return (
    <span className="text-primary drop-shadow-[0_0_15px_rgba(234,88,12,0.5)]">
      {words[index].substring(0, subIndex)}
      <span className={`opacity-${blink ? "100" : "0"} transition-opacity`}>|</span>
    </span>
  );
}
