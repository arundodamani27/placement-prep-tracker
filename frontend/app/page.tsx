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

type GitHubStats = {
  total_contributions: number;
  current_streak: number;
  longest_streak: number;
};

type StatCardProps = {
  title: string;
  value: string | number;
  accent: string;
};

function StatCard({ title, value, accent }: StatCardProps) {
  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
      <p className="text-sm uppercase tracking-wider text-slate-400 mb-3">
        {title}
      </p>
      <p className={`text-4xl font-bold ${accent}`}>{value}</p>
    </div>
  );
}

export default function Home() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const profileResponse = await fetch(
        `http://127.0.0.1:8000/github/${username}`
      );

      if (!profileResponse.ok) {
        throw new Error("GitHub user not found");
      }

      const profileData = await profileResponse.json();

      const statsResponse = await fetch(
        `http://127.0.0.1:8000/github/${username}/stats`
      );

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

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Placement Prep Dashboard
            </h1>
            <p className="text-slate-400 mt-1">
              Track your developer progress in one place
            </p>
          </div>

          <div className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-300">
            GitHub Module
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Search */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl mb-10">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Search GitHub username..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchProfile()}
              className="flex-1 px-5 py-4 rounded-2xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button
              onClick={fetchProfile}
              disabled={loading}
              className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 font-semibold transition-all"
            >
              {loading ? "Fetching..." : "Fetch Profile"}
            </button>
          </div>

          {error && (
            <div className="mt-4 rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-red-400">
              {error}
            </div>
          )}
        </div>

        {/* Empty State */}
        {!profile && !loading && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-16 text-center">
            <h2 className="text-3xl font-semibold mb-4">
              Start Tracking Your GitHub Progress
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Enter your GitHub username to view repositories, contribution
              streaks, followers, and developer activity metrics.
            </p>
          </div>
        )}

        {/* Profile */}
        {profile && (
          <>
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl mb-10">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <img
                  src={profile.avatar_url}
                  alt="GitHub Avatar"
                  className="w-36 h-36 rounded-full border-4 border-indigo-500 shadow-lg"
                />

                <div className="flex-1 text-center lg:text-left">
                  <h2 className="text-4xl font-bold">{profile.name}</h2>

                  <p className="text-indigo-400 text-xl mt-2">
                    @{profile.username}
                  </p>

                  <p className="text-slate-400 mt-5 max-w-3xl leading-relaxed">
                    {profile.bio || "No bio available"}
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              <StatCard
                title="Repositories"
                value={profile.public_repos}
                accent="text-indigo-400"
              />

              <StatCard
                title="Followers"
                value={profile.followers}
                accent="text-emerald-400"
              />

              <StatCard
                title="Following"
                value={profile.following}
                accent="text-violet-400"
              />

              <StatCard
                title="Contributions"
                value={stats?.total_contributions || 0}
                accent="text-amber-400"
              />

              <StatCard
                title="Current Streak"
                value={`${stats?.current_streak || 0} days`}
                accent="text-pink-400"
              />

              <StatCard
                title="Longest Streak"
                value={`${stats?.longest_streak || 0} days`}
                accent="text-red-400"
              />
            </div>
          </>
        )}
      </div>
    </main>
  );
}