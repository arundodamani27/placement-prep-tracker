"use client";

import { useState } from "react";

type GitHubProfile = {
  name: string;
  username: string;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  bio: string;
};

type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

type GitHubStats = {
  total_contributions: number;
  current_streak: number;
  longest_streak: number;
  contributions: ContributionDay[];
};

function getContributionColor(level: number) {
  switch (level) {
    case 0:
      return "bg-[#161b22]";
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

function formatTooltip(date: string, count: number) {
  const d = parseLocalDate(date);

  const formatted = d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (count === 0) return `No contributions on ${formatted}`;
  if (count === 1) return `1 contribution on ${formatted}`;
  return `${count} contributions on ${formatted}`;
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
  startDate.setDate(startDate.getDate() - 364);

  while (startDate.getDay() !== 0) {
    startDate.setDate(startDate.getDate() - 1);
  }

  const contributionMap = new Map(
    contributions.map((day) => [day.date, day])
  );

  const calendar: (ContributionDay | null)[] = [];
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
    const day = calendar[i];
    if (!day) continue;

    const month = parseLocalDate(day.date).toLocaleString("default", {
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
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <p className="text-slate-400 text-sm uppercase mb-3">{title}</p>
      <p className={`text-3xl font-bold ${accent}`}>{value}</p>
    </div>
  );
}

export default function GitHubPage() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    if (!username.trim()) {
      setError("Enter GitHub username");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const profileResponse = await fetch(
        `http://127.0.0.1:8000/github/${username}`
      );

      const statsResponse = await fetch(
        `http://127.0.0.1:8000/github/${username}/stats`
      );

      if (!profileResponse.ok || !statsResponse.ok) {
        throw new Error();
      }

      const profileData = await profileResponse.json();
      const statsData = await statsResponse.json();

      setProfile(profileData);
      setStats(statsData);
    } catch {
      setError("Unable to fetch GitHub data");
      setProfile(null);
      setStats(null);
    } finally {
      setLoading(false);
    }
  };

  const { calendar, monthLabels } = stats
    ? buildCalendar(stats.contributions)
    : { calendar: [], monthLabels: [] };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-3">GitHub Tracker</h1>
      <p className="text-slate-400 mb-8">
        Track GitHub coding consistency
      </p>

      <div className="flex gap-4 mb-10">
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchProfile()}
          className="flex-1 px-5 py-4 rounded-2xl bg-slate-900 border border-slate-800 text-white"
        />

        <button
          onClick={fetchProfile}
          disabled={loading}
          className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500"
        >
          {loading ? "Loading..." : "Fetch"}
        </button>
      </div>

      {error && <p className="text-red-400 mb-6">{error}</p>}

      {profile && stats && (
        <>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-8 flex gap-8 items-center">
            <img
              src={profile.avatar_url}
              alt="avatar"
              className="w-28 h-28 rounded-full border-4 border-indigo-500"
            />

            <div>
              <h2 className="text-3xl font-bold">{profile.name}</h2>
              <p className="text-indigo-400">@{profile.username}</p>
              <p className="text-slate-400 mt-3">
                {profile.bio || "No bio available"}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
            <StatCard
              title="Repositories"
              value={profile.public_repos}
              accent="text-indigo-400"
            />
            <StatCard
              title="Followers"
              value={profile.followers}
              accent="text-green-400"
            />
            <StatCard
              title="Following"
              value={profile.following}
              accent="text-purple-400"
            />
            <StatCard
              title="Contributions"
              value={stats.total_contributions}
              accent="text-yellow-400"
            />
            <StatCard
              title="Current Streak"
              value={`${stats.current_streak} days`}
              accent="text-pink-400"
            />
            <StatCard
              title="Longest Streak"
              value={`${stats.longest_streak} days`}
              accent="text-red-400"
            />
          </div>

          <div className="bg-[#0d1117] border border-slate-700 rounded-2xl p-6 w-fit">
            <h3 className="text-2xl font-bold mb-6">
              {stats.total_contributions} contributions in the last year
            </h3>

            <div className="overflow-x-auto">
              <div className="w-fit">
                <div className="relative ml-10 h-6 mb-3">
                  {monthLabels.map((month) => (
                    <span
                      key={month.weekIndex}
                      className="absolute text-sm text-slate-400"
                      style={{
                        left: `${month.weekIndex * 16}px`,
                      }}
                    >
                      {month.label}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <div className="grid grid-rows-7 gap-1 text-xs text-slate-400">
                    <div></div>
                    <div>Mon</div>
                    <div></div>
                    <div>Wed</div>
                    <div></div>
                    <div>Fri</div>
                    <div></div>
                  </div>

                  <div className="grid grid-flow-col grid-rows-7 gap-1"
                  style={
                    {
                      gridAutoColumns: "12px",
                    }
                  }>
                    {calendar.map((day, index) => {
                      if (!day) {
                        return (
                          <div
                            key={index}
                            className="w-3 h-3 rounded-sm opacity-0"
                          />
                        );
                      }

                      return (
                        <div
                          key={index}
                          title={formatTooltip(day.date, day.count)}
                          className={`w-3 h-3 rounded-sm ${getContributionColor(
                            day.level
                          )}`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end items-center gap-2 mt-4 text-sm text-slate-400">
                  <span>Less</span>
                  <div className="w-3 h-3 rounded-sm bg-[#161b22]" />
                  <div className="w-3 h-3 rounded-sm bg-green-900" />
                  <div className="w-3 h-3 rounded-sm bg-green-700" />
                  <div className="w-3 h-3 rounded-sm bg-green-500" />
                  <div className="w-3 h-3 rounded-sm bg-green-300" />
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}