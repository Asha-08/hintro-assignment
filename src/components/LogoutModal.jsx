import React from "react";

export default function LogoutModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl p-6 w-full max-w-[340px] shadow-2xl border border-gray-100 transform transition-all scale-100 text-center md:text-left">
        <h3 className="text-base font-bold text-gray-900 mb-2">Leaving already?</h3>
        <p className="text-xs text-gray-500 leading-relaxed mb-6">
          You can log back in anytime to continue your meetings with Hintro.
        </p>
        
        <div className="flex gap-3 justify-end">
          <button 
            onClick={onClose}
            className="flex-1 md:flex-none px-4 py-2 text-xs font-semibold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            className="flex-1 md:flex-none px-4 py-2 text-xs font-semibold bg-black text-white rounded-lg hover:bg-gray-800 transition shadow"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}