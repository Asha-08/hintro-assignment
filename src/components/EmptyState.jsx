import React from "react";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4 bg-white border border-dashed border-gray-100 rounded-2xl shadow-xs mt-4">
      {/*  Icon Area */}
      <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center text-xl mb-4">
        📅
      </div>
      <h4 className="text-sm font-bold text-gray-800 mb-1">No Recent Calls</h4>
      <p className="text-xs text-gray-400 max-w-[260px] leading-relaxed mb-5">
        Connect your Google Calendar to see upcoming meetings, get reminders, and join calls directly from Hintro.
      </p>
      <button className="border border-gray-300 text-gray-800 text-xs font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition">
        Start a call
      </button>
    </div>
  );
}