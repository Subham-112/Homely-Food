"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Crown, Trophy, Flame, ChevronRight, Target } from "lucide-react";
import {
  getCustomerLeaderboard,
  getLeaderboardConfig,
  CustomerLeaderboardResponse,
  LeaderboardConfigData,
} from "@/services/leaderboardService";

interface LeaderboardHomeCardProps {
  carouselMode?: boolean;
}

export const LeaderboardHomeCard: React.FC<LeaderboardHomeCardProps> = ({
  carouselMode = false,
}) => {
  const [boardData, setBoardData] = useState<CustomerLeaderboardResponse | null>(null);
  const [config, setConfig] = useState<LeaderboardConfigData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    const loadLeaderboardSummary = async () => {
      try {
        const [boardRes, cfgRes] = await Promise.all([
          getCustomerLeaderboard("monthly"),
          getLeaderboardConfig(),
        ]);
        if (!mounted) return;
        setBoardData(boardRes);
        setConfig(cfgRes);
      } catch (err) {
        console.error("Failed to load home leaderboard card:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadLeaderboardSummary();
    return () => {
      mounted = false;
    };
  }, []);

  const userProgress = boardData?.userProgress ?? null;
  const topLeader = boardData?.topLeaderboard?.[0] ?? null;
  const minEligibleAmount = config?.minEligibleOrderAmount ?? 80;
  const targetStreakDays = config?.orderStreakDays ?? 5;
  const targetMaintainDays = config?.positionMaintainDays ?? 5;

  return (
    <div
      className={`w-full h-full shrink-0 bg-gradient-to-br from-[#0B392B] via-[#07281E] to-[#041A14] text-white rounded-2xl ${
        carouselMode ? "py-3.5 px-9 sm:py-6 sm:px-12" : "p-3.5 sm:p-6"
      } shadow-xl relative overflow-hidden flex flex-col justify-between gap-3 border border-[#0B392B]/80 group`}
    >
      {/* Background Decorative Pattern & Glow */}
      <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
      <div className="absolute -left-10 -top-10 w-36 h-36 rounded-full bg-amber-500/10 blur-2xl pointer-events-none" />

      {loading ? (
        <div className="flex items-center justify-center flex-1 py-8 z-10 animate-pulse">
          <div className="flex flex-col items-center gap-2 text-emerald-200/70">
            <Trophy className="w-8 h-8 text-amber-300/60" />
            <span className="text-xs font-semibold">Loading leaderboard status...</span>
          </div>
        </div>
      ) : (
        <>
          {/* Main Container: Left Badge/Trophy, Right Content */}
          <div className="flex items-center gap-3 z-10 w-full">
            {/* Left Side (Rank Emblem) */}
            <div className="w-[34%] sm:w-[40%] shrink-0 flex items-center justify-center">
              <div className="w-full aspect-square max-w-[104px] sm:max-w-[120px] rounded-2xl bg-gradient-to-br from-amber-400/20 via-amber-500/10 to-emerald-500/20 border border-amber-400/35 flex flex-col items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300 p-2">
                {userProgress ? (
                  <>
                    <Crown className="w-6 h-6 sm:w-8 sm:h-8 text-amber-300 drop-shadow-md mb-0.5" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-200/80">
                      Rank
                    </span>
                    <span className="text-xl sm:text-3xl font-black text-white font-poppins leading-none">
                      #{userProgress.rank}
                    </span>
                  </>
                ) : (
                  <>
                    <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-amber-300 drop-shadow-md mb-1" />
                    <span className="text-[10px] sm:text-xs font-extrabold text-amber-200 uppercase tracking-wider text-center">
                      Join Race
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Right Side (Customer Leaderboard Details) */}
            <div className="flex-1 min-w-0 flex flex-col gap-1.5">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-1">
                  <h2 className="text-base sm:text-lg font-extrabold font-poppins text-amber-300 tracking-wide truncate">
                    Leaderboard
                  </h2>

                  <Link
                    href="/leaderboard"
                    className="hidden sm:flex items-center gap-1 text-[11px] font-extrabold text-amber-300 hover:text-white bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-xl border border-white/15 transition-all cursor-pointer shadow-xs shrink-0"
                  >
                    <span>View Board</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>

                <p className="text-[11px] sm:text-[11px] text-emerald-200/80 font-medium leading-tight truncate">
                  {userProgress
                    ? `${userProgress.completedOrdersCount} Qualifying ${
                        userProgress.completedOrdersCount === 1 ? "Order" : "Orders"
                      } This Month`
                    : `Orders ₹${minEligibleAmount}+ qualify for monthly prizes`}
                </p>
              </div>

              {/* Eligible Spend / Gap Display */}
              <div className="mt-0.5">
                <span className="text-[11px] sm:text-[10px] font-extrabold text-emerald-300/80 uppercase tracking-widest block">
                  {userProgress ? "Monthly Eligible Spend" : "Your Status"}
                </span>

                {userProgress ? (
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mt-0.5">
                    <span className="text-2xl sm:text-4xl font-black text-white font-poppins tracking-tight">
                      ₹{userProgress.totalSpending.toLocaleString("en-IN")}
                    </span>
                    {userProgress.rank === 1 ? (
                      <span className="text-[10px] sm:text-xs font-extrabold text-emerald-950 bg-amber-300 px-2 py-0.5 rounded-full">
                        Holding #1
                      </span>
                    ) : (
                      <span className="text-[11px] sm:text-xs font-bold text-amber-300 inline-flex items-center gap-1">
                        <Target className="w-3 h-3 shrink-0" />
                        ₹{userProgress.gapToFirst.toLocaleString("en-IN")} to #1
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col mt-0.5">
                    <span className="text-lg sm:text-2xl font-black text-white font-poppins tracking-tight">
                      Unranked Yet
                    </span>
                    {topLeader && (
                      <span className="text-[11px] font-bold text-amber-300 truncate">
                        #1 Leader: {topLeader.customerName} (₹
                        {topLeader.totalSpending.toLocaleString("en-IN")})
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Mobile View Leaderboard Link */}
              <Link
                href="/leaderboard"
                className="flex sm:hidden items-center gap-1 text-[10px] font-extrabold text-amber-300 hover:text-white bg-white/10 hover:bg-white/20 px-2.5 py-0.5 rounded-lg border border-white/15 transition-all cursor-pointer shadow-xs w-fit mt-0.5"
              >
                <span>View Leaderboard</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Bottom Summary Stats */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 z-10 text-xs">
            <div className="flex flex-col gap-0.5">
              <span className="text-emerald-200/70 block text-[10px] uppercase font-bold tracking-wider">
                Daily Streak
              </span>
              <span className="font-extrabold text-white text-xs sm:text-sm flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400 shrink-0" />
                <span>
                  {userProgress?.consecutiveOrderDays ?? 0} / {targetStreakDays} Days
                </span>
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-emerald-200/70 block text-[10px] uppercase font-bold tracking-wider">
                Rank Maintained
              </span>
              <span className="font-extrabold text-white text-xs sm:text-sm">
                {userProgress?.consecutiveDaysAtCurrentRank ?? 0} / {targetMaintainDays} Days
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LeaderboardHomeCard;
