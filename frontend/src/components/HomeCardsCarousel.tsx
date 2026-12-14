"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import HomelyCoinCard from "./HomelyCoinCard";
import LeaderboardHomeCard from "./LeaderboardHomeCard";

export const HomeCardsCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<0 | 1>(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const canGoLeft = activeIndex > 0;
  const canGoRight = activeIndex < 1;

  const goPrev = () => {
    if (canGoLeft) setActiveIndex(0);
  };

  const goNext = () => {
    if (canGoRight) setActiveIndex(1);
  };

  // Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 35;

    if (distance > minSwipeDistance && canGoRight) {
      setActiveIndex(1);
    } else if (distance < -minSwipeDistance && canGoLeft) {
      setActiveIndex(0);
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Mouse Drag Handlers for Desktop Swiping
  const handleMouseDown = (e: React.MouseEvent) => {
    touchStartX.current = e.clientX;
    touchEndX.current = null;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (touchStartX.current !== null) {
      touchEndX.current = e.clientX;
    }
  };

  const handleMouseUp = () => {
    if (touchStartX.current === null || touchEndX.current === null) {
      touchStartX.current = null;
      return;
    }
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 35;

    if (distance > minSwipeDistance && canGoRight) {
      setActiveIndex(1);
    } else if (distance < -minSwipeDistance && canGoLeft) {
      setActiveIndex(0);
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <div
        className="relative w-full overflow-hidden rounded-2xl select-none cursor-grab active:cursor-grabbing"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Left Navigation Arrow */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          disabled={!canGoLeft}
          aria-label="Previous card"
          className={`absolute left-1.5 sm:left-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border backdrop-blur-sm transition-all ${
            canGoLeft
              ? "bg-white/15 hover:bg-white/30 text-white border-white/25 shadow-md cursor-pointer active:scale-95"
              : "bg-white/5 text-white/30 border-white/10 opacity-40 cursor-not-allowed pointer-events-none"
          }`}
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Horizontal Sliding Track */}
        <div
          className="flex w-full transition-transform duration-300 ease-out items-stretch"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          <div className="w-full shrink-0 flex">
            <HomelyCoinCard showActionLink={true} carouselMode={true} />
          </div>
          <div className="w-full shrink-0 flex">
            <LeaderboardHomeCard carouselMode={true} />
          </div>
        </div>

        {/* Right Navigation Arrow */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          disabled={!canGoRight}
          aria-label="Next card"
          className={`absolute right-1.5 sm:right-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border backdrop-blur-sm transition-all ${
            canGoRight
              ? "bg-white/15 hover:bg-white/30 text-white border-white/25 shadow-md cursor-pointer active:scale-95"
              : "bg-white/5 text-white/30 border-white/10 opacity-40 cursor-not-allowed pointer-events-none"
          }`}
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Pagination Dots Indicator */}
      <div className="flex items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          aria-label="Show Homely Coins card"
          className={`h-1.5 rounded-full transition-all cursor-pointer ${
            activeIndex === 0
              ? "w-6 bg-[#0B392B]"
              : "w-1.5 bg-[#0B392B]/25 hover:bg-[#0B392B]/50"
          }`}
        />
        <button
          type="button"
          onClick={() => setActiveIndex(1)}
          aria-label="Show Leaderboard card"
          className={`h-1.5 rounded-full transition-all cursor-pointer ${
            activeIndex === 1
              ? "w-6 bg-[#0B392B]"
              : "w-1.5 bg-[#0B392B]/25 hover:bg-[#0B392B]/50"
          }`}
        />
      </div>
    </div>
  );
};

export default HomeCardsCarousel;
