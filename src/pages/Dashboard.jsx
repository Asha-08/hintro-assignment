import React, { useState, useEffect } from "react";
import { getProfile, getStats, getCalls, formatDuration, formatTimeAgo, formatDateHeader } from "../lib/api";
import StatCard from "../components/StatCard";
import EmptyState from "../components/EmptyState";
import RecentCalls from "../components/RecentCalls";


export default function Dashboard({ userId }) {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [calls, setCalls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [profileRes, statsRes, callsRes] = await Promise.all([
          getProfile(userId),
          getStats(userId),
          getCalls(userId, 5)
        ]);
        setProfile(profileRes.data);
        setStats(statsRes.data);
        setCalls(callsRes.data.callSessions || []);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [userId]);

  if (loading) {
    return <div className="p-8 text-center text-xs font-semibold text-gray-400 tracking-wider">LOADING...</div>;
  }

  // groupcalls according to date
  const groupedCalls = calls.reduce((groups, call) => {
    const date = formatDateHeader(call.started_at);
    if (!groups[date]) groups[date] = [];
    groups[date].push(call);
    return groups;
  }, {});

  return (
    <div className="max-w-4xl mx-auto">
      {/* Greeting Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="text-xl md:text-2xl font-bold flex items-center gap-1.5 text-gray-900">
            Hi, {profile?.firstName || "Name"} 👋 Welcome to Hintro
          </h1>
          <p className="text-gray-400 text-xs mt-0.5">Ready to make your next call smarter?</p>
        </div>
        <button className="bg-black text-white text-xs font-semibold py-2.5 px-4 rounded-lg hover:bg-gray-800 transition w-full sm:w-auto text-center shadow-sm">
          Start New Call
        </button>
      </div>

      {/* Grid Layout: Responsive Mobile (2 Columns) & Desktop (4 Columns) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-10">
        <StatCard title="Total Sessions" value={stats?.totalSessions || 0} icon="📊" iconBg="bg-red-50 text-red-500" />
        <StatCard title="Average Duration" value={formatDuration(stats?.averageDuration)} icon="⏱️" iconBg="bg-cyan-50 text-cyan-500" />
        <StatCard title="AI Used" value={`${stats?.totalAIInteractions || 0} times`} icon="✨" iconBg="bg-green-50 text-green-500" />
        <StatCard title="Last Session" value={formatTimeAgo(stats?.lastSession)} icon="📅" iconBg="bg-purple-50 text-purple-500" />
      </div>

      {/* Bottom Section: Recent Calls */}
      <div>
        <h3 className="text-center font-bold text-gray-600 text-[11px] tracking-widest uppercase mb-5">Recent calls</h3>
        
        {calls.length === 0 ? (
          <EmptyState />
        ) : (
          <RecentCalls groupedCalls={groupedCalls} />
        )}
      </div>
    </div>
  );
}