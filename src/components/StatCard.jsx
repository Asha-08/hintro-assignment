import React from "react";

export default function StatCard({ title, value, icon, iconBg }) {
  return (
    <div className="bg-white border border-gray-50 rounded-xl p-4 flex items-center gap-3 shadow-xs">
      <div className={`p-2.5 rounded-lg text-lg ${iconBg}`}>
        {icon}
      </div>
      <div>
        <p className="text-gray-400 text-[11px] font-medium tracking-wide uppercase">{title}</p>
        <p className="text-lg font-bold text-gray-900 mt-0.5">{value}</p>
      </div>
    </div>
  );
}