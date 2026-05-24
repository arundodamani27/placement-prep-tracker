"use client";

import { useState } from "react";

type LeetCodeProfile = {
  username: string;
  avatar: string;
  ranking: number;
  reputation: number;
  total_solved: number;
  easy: number;
  medium: number;
  hard: number;
  acceptance: number;
};

type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

type LeetCodeCalendar = {
  current_streak: number;
  longest_streak: number;
  contributions: ContributionDay[];
};

function getContributionColor(level: number) {
  switch (level) {
    case 0:
      return "bg-slate-700";
    case 1:
      return "bg-green-900";
    case 2:
      return "bg-green-700";
    case 3:
      return "bg-green-500";
    default:
      return "bg-green-300";
  }
}

function parseLocalDate(dateStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function buildCalendar(contributions: ContributionDay[]) {
  if (!contributions.length) {
    return { calendar: [], monthLabels: [] };
  }

  const today = new Date();
  const endDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const startDate = new Date(endDate);
  startDate.setDate(startDate.getDate() - 180);

  while (startDate.getDay() !== 0) {
    startDate.setDate(startDate.getDate() - 1);
  }

  const contributionMap = new Map(
    contributions.map((day) => [day.date, day])
  );

  const calendar: ContributionDay[] = [];
  const current = new Date(startDate);

  while (current <= endDate) {
    const dateKey = formatDateString(current);

    if (contributionMap.has(dateKey)) {
      calendar.push(contributionMap.get(dateKey)!);
    } else {
      calendar.push({
        date: dateKey,
        count: 0,
        level: 0,
      });
    }

    current.setDate(current.getDate() + 1);
  }

  const monthLabels: { label: string; weekIndex: number }[] = [];
  let lastMonth = "";

  for (let i = 0; i < calendar.length; i += 7) {
    const month = parseLocalDate(calendar[i].date).toLocaleString("default", {
      month: "short",
    });

    if (month !== lastMonth) {
      monthLabels.push({
        label: month,
        weekIndex: i / 7,
      });

      lastMonth = month;
    }
  }

  return { calendar, monthLabels };
}

function StatCard({
  title,
  value,
  accent,
}: {
  title: string;
  value: string | number;
  accent: string;
}) {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
      <p className="text-slate-400 text-sm uppercase mb-2">{title}</p>
      <p className={`text-3xl font-bold ${accent}`}>{value}</p>
    </div>
  );
}

export default function LeetCodePage() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState<LeetCodeProfile | null>(null);
  const [calendarData, setCalendarData] = useState<LeetCodeCalendar | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchLeetCodeData = async () => {
    if (!username.trim()) {
      setError("Enter LeetCode username");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const profileResponse = await fetch(
        `http://127.0.0.1:8000/leetcode/${username}`
      );

      const calendarResponse = await fetch(
        `http://127.0.0.1:8000/leetcode/${username}/calendar`
      );

      if (!profileResponse.ok || !calendarResponse.ok) {
        throw new Error();
      }

      const profileData = await profileResponse.json();
      const calendar = await calendarResponse.json();

      setProfile(profileData);
      setCalendarData(calendar);
    } catch {
      setError("Unable to fetch LeetCode data");
      setProfile(null);
      setCalendarData(null);
    } finally {
      setLoading(false);
    }
  };

  const { calendar, monthLabels } = calendarData
    ? buildCalendar(calendarData.contributions)
    : { calendar: [], monthLabels: [] };

  const activeDays = calendarData
    ? calendarData.contributions.filter((d) => d.count > 0).length
    : 0;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-3">LeetCode Tracker</h1>
      <p className="text-slate-400 mb-8">
        Track your coding journey
      </p>

      <div className="flex gap-4 mb-10">
        <input
          type="text"
          placeholder="Enter LeetCode username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchLeetCodeData()}
          className="flex-1 px-5 py-4 rounded-2xl bg-slate-900 border border-slate-800 text-white"
        />

        <button
          onClick={fetchLeetCodeData}
          disabled={loading}
          className="px-8 py-4 rounded-2xl bg-green-600 hover:bg-green-500"
        >
          {loading ? "Loading..." : "Fetch"}
        </button>
      </div>

      {error && <p className="text-red-400 mb-6">{error}</p>}

      {profile && calendarData && (
        <>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-8 flex gap-8 items-center">
            <img
              src={profile.avatar}
              alt="avatar"
              className="w-24 h-24 rounded-full border-4 border-green-500"
            />

            <div>
              <h2 className="text-3xl font-bold">{profile.username}</h2>
              <p className="text-green-400 mt-2">
                Ranking #{profile.ranking}
              </p>
              <p className="text-slate-400">
                Reputation: {profile.reputation}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-6 mb-10">
            <StatCard title="Total Solved" value={profile.total_solved} accent="text-white" />
            <StatCard title="Easy" value={profile.easy} accent="text-green-400" />
            <StatCard title="Medium" value={profile.medium} accent="text-yellow-400" />
            <StatCard title="Hard" value={profile.hard} accent="text-red-400" />
            <StatCard title="Acceptance" value={`${profile.acceptance}%`} accent="text-cyan-400" />
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 w-fit">
            <div className="flex items-center justify-between mb-8 gap-10">
              <div className="flex gap-10">
                <div>
                  <p className="text-slate-400 text-sm">Total Active Days</p>
                  <p className="text-2xl font-bold">{activeDays}</p>
                </div>

                <div>
                  <p className="text-slate-400 text-sm">Max Streak</p>
                  <p className="text-2xl font-bold text-green-400">
                    {calendarData.longest_streak}
                  </p>
                </div>

                <div>
                  <p className="text-slate-400 text-sm">Current Streak</p>
                  <p className="text-2xl font-bold text-green-300">
                    {calendarData.current_streak}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="relative h-6 mb-4">
                {monthLabels.map((month) => (
                  <span
                    key={month.weekIndex}
                    className="absolute text-sm text-slate-400"
                    style={{
                      left: `${month.weekIndex * 18}px`,
                    }}
                  >
                    {month.label}
                  </span>
                ))}
              </div>

              <div className="grid grid-flow-col grid-rows-7 gap-1">
                {calendar.map((day, index) => (
                  <div
                    key={index}
                    className={`w-4 h-4 rounded ${getContributionColor(day.level)}`}
                    title={`${day.count} submissions`}
                  />
                ))}
              </div>

              <div className="flex justify-end items-center gap-2 mt-6 text-sm text-slate-400">
                <span>Less</span>
                <div className="w-4 h-4 rounded bg-slate-700" />
                <div className="w-4 h-4 rounded bg-green-900" />
                <div className="w-4 h-4 rounded bg-green-700" />
                <div className="w-4 h-4 rounded bg-green-500" />
                <div className="w-4 h-4 rounded bg-green-300" />
                <span>More</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}