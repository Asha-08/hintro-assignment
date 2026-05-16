import React from "react";

export default function RecentCalls({ groupedCalls }) {
  return (
    <div className="space-y-5">
      {Object.keys(groupedCalls).map((dateHeader) => (
        <div key={dateHeader}>
          {/* Date Label */}
          <p className="text-[11px] font-semibold text-gray-400 mb-2.5 ml-1 uppercase tracking-wider">
            {dateHeader}
          </p>
          
          <div className="space-y-2">
            {groupedCalls[dateHeader].map((call) => (
              <div 
                key={call._id} 
                className="bg-white border border-gray-50/60 p-3.5 rounded-xl flex items-center justify-between shadow-xs hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  {/* Avatar Icon */}
                  <div className="w-9 h-9 bg-purple-600 text-white rounded-xl flex items-center justify-center font-bold text-xs shrink-0">
                    {call.description ? call.description[0].toUpperCase() : "C"}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-xs">
                      {call.description || "Untitled Call"}
                    </p>
                    {/* Participant Avatars */}
                    <div className="flex -space-x-1 mt-1 overflow-hidden">
                      <span className="inline-block h-3.5 w-3.5 rounded-full bg-gray-200 ring-2 ring-white text-[8px] font-bold text-center">U</span>
                      <span className="inline-block h-3.5 w-3.5 rounded-full bg-blue-200 ring-2 ring-white text-[8px] font-bold text-center">C</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-medium text-gray-400">
                    {new Date(call.started_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <button className="text-gray-300 hover:text-gray-500 font-bold text-base px-1">
                    ⋮
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}