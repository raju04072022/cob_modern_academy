"use client";

import React, {
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

const Carousel = ({
  RenderedItem,
  isHover=false,
  dataLength,
}: {
  RenderedItem: ReactNode;
  dataLength: number;
  isHover:boolean
}) => {
  const [carouIndex, setCarouIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  const listRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(false);

  // Scroll to child
  const scrolltoView = (index: number) => {
    const listNode = listRef.current;
    const child = listNode?.children[index] as HTMLElement | undefined;

    child?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  // Main sliding logic
  const moveSlider = useCallback(() => {
    setCarouIndex((prev) => {
      let next = prev;

      if (direction === "forward") {
        if (prev === dataLength - 1) {
          // reached last, go backward
          setDirection("backward");
          next = prev - 1;
        } else {
          next = prev + 1;
        }
      } else {
        if (prev === 0) {
          // reached start, go forward
          setDirection("forward");
          next = prev + 1;
        } else {
          next = prev - 1;
        }
      }

      scrolltoView(next);
      return next;
    });
  }, [direction, dataLength]);

  // Observe visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.8 }
    );

    const el = containerRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  // Auto slide
  useEffect(() => {
    if (!inView||isHover) return;

    const interval = setInterval(() => {
      moveSlider();
    }, 5000);

    return () => clearInterval(interval);
  }, [inView, moveSlider,isHover]);

  // Button actions
  const handleIncrement = () => {
    setDirection("forward");
    moveSlider();
  };

  const handleDecrement = () => {
    setDirection("backward");
    moveSlider();
  };

  return (
    <div
      className="relative h-full flex w-full"
      ref={containerRef}
    >
      {/* Left Button */}
      <button
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-900/45 text-lg text-white shadow backdrop-blur-md transition hover:bg-slate-900/70 sm:left-4 sm:h-12 sm:w-12"
        onClick={handleDecrement}
      >
        {"<"}
      </button>

      {/* Slider */}
      <div
        className="flex h-full min-w-0 w-full overflow-hidden scroll-smooth snap-x snap-mandatory box-border"
        ref={listRef}
      >
        {RenderedItem}
      </div>

      {/* Right Button */}
      <button
        aria-label="Next slide"
        className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-900/45 text-lg text-white shadow backdrop-blur-md transition hover:bg-slate-900/70 sm:right-4 sm:h-12 sm:w-12"
        onClick={handleIncrement}
      >
        {">"}
      </button>
    </div>
  );
};

export default Carousel;
