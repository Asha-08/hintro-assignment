
import axios from "axios";

const api = axios.create({
  baseURL: "https://mock-backend-hintro.vercel.app/",
});

export const getHeaders = (userId = "u1") => ({
  headers: {
    "x-user-id": userId,
  },
});

export const getProfile = (userId) =>
  api.get("/api/auth/profile", getHeaders(userId));

export const getStats = (userId) =>
  api.get("/api/call-sessions/stats", getHeaders(userId));

export const getCalls = (userId, limit = 10) =>
  api.get(`/api/call-sessions?limit=${limit}`, getHeaders(userId));

// sec to "Xm Ysec" format
export const formatDuration = (totalSeconds) => {
  if (!totalSeconds) return "0s";
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes > 0 ? `${minutes}m ${seconds}sec` : `${seconds}sec`;
};

// ISO Date to"2 days ago" or "April 29th" format
export const formatTimeAgo = (dateString) => {
  if (!dateString || (Array.isArray(dateString) && dateString.length === 0)) return "No data";
  
 
  const targetDate = Array.isArray(dateString) ? new Date(dateString[0]) : new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - targetDate);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "1 day ago";
  if (diffDays > 1) return `${diffDays} days ago`;
  
  return targetDate.toLocaleDateString();
};

export const formatDateHeader = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) + 
    (day => { if (day > 3 && day < 21) return 'th'; switch (day % 10) { case 1: return "st"; case 2: return "nd"; case 3: return "rd"; default: return "th"; } })(date.getDate());
};