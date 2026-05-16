import React, { useState } from "react";
import { LayoutDashboard, PhoneCall, FolderMinus, MessageSquare, Sliders, History, MessageCircleQuestion, HelpCircle } from "lucide-react";

export default function Sidebar() {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;

    const existingFeedback = JSON.parse(localStorage.getItem("hintro_feedbacks")) || [];
    const newFeedback = { id: Date.now(), text: feedbackText, date: new Date().toISOString() };
    localStorage.setItem("hintro_feedbacks", JSON.stringify([...existingFeedback, newFeedback]));
    
    alert("Feedback stored in LocalStorage!");
    setFeedbackText("");
    setIsFeedbackOpen(false);
  };

  return (
    <div className="w-64 bg-white border-r border-gray-100 flex flex-col justify-between p-5 h-full select-none">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-black mb-8 pl-2">Hintro</h2>

        <ul className="space-y-1">
          <li className="flex items-center gap-3 bg-blue-50 text-blue-600 px-3 py-2.5 rounded-xl font-semibold text-sm cursor-pointer shadow-sm">
            <LayoutDashboard size={18} /> Dashboard
          </li>
          <li className="flex items-center text-gray-500 hover:bg-gray-50 hover:text-black px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition gap-3">
            <PhoneCall size={18} /> Call Insights
          </li>
          <li className="flex items-center justify-between text-gray-500 hover:bg-gray-50 hover:text-black px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition">
            <span className="flex items-center gap-3"><FolderMinus size={18} /> Knowledge Base</span>
            <HelpCircle size={14} className="text-gray-300" />
          </li>
          <li className="flex items-center justify-between text-gray-500 hover:bg-gray-50 hover:text-black px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition">
            <span className="flex items-center gap-3"><MessageSquare size={18} /> Prompts</span>
            <HelpCircle size={14} className="text-gray-300" />
          </li>
          <li className="flex items-center justify-between text-gray-500 hover:bg-gray-50 hover:text-black px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition">
            <span className="flex items-center gap-3"><Sliders size={18} /> Boxy Controls</span>
            <HelpCircle size={14} className="text-gray-300" />
          </li>
        </ul>
      </div>

      <div className="space-y-4">
        <div className="space-y-0.5">
          <button 
            onClick={() => console.log(JSON.parse(localStorage.getItem("hintro_feedbacks")) || [])}
            className="w-full flex items-center gap-3 text-gray-500 hover:text-black hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium transition text-left"
          >
            <History size={16} /> Feedback History
          </button>
          
          <button 
            onClick={() => setIsFeedbackOpen(true)}
            className="w-full flex items-center gap-3 text-gray-500 hover:text-black hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium transition text-left"
          >
            <MessageCircleQuestion size={16} /> Feedback
          </button>
        </div>
        
        <button className="w-full bg-[#EFEFEF] text-gray-700 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-200 transition tracking-wide">
          Upgrade
        </button>
      </div>

      {/* Feedback Modal */}
      {isFeedbackOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Submit Feedback</h3>
            <textarea
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Write your suggestions..."
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 h-32 resize-none"
              required
            />
            <div className="flex justify-end gap-2 mt-4">
              <button type="button" onClick={() => setIsFeedbackOpen(false)} className="px-4 py-2 text-xs font-semibold text-gray-500 hover:bg-gray-100 rounded-lg">Cancel</button>
              <button type="submit" onClick={handleFeedbackSubmit} className="px-4 py-2 text-xs font-semibold bg-black text-white rounded-lg">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}