export const formatDuration = (sec) => {
  if (!sec) return "0 min";
  const min = Math.floor(sec / 60);
  return `${min} min`;
};

export const formatDate = (date) => {
  if (!date) return "No data";
  return new Date(date).toLocaleDateString();
};