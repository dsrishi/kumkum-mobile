export const convertDateToLastSeen = (date?: Date) => {
  if (date) {
    const currentDate = new Date();
    const lastSeen = new Date(date);
    const diff = currentDate.getTime() - lastSeen.getTime();
    const diffInMinutes = Math.floor(diff / 1000 / 60);
    if (diffInMinutes < 1) {
      return "Online";
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`;
    } else if (diffInMinutes < 10080) {
      return `${Math.floor(diffInMinutes / 1440)}d ago`;
    } else if (diffInMinutes < 43800) {
      return `${Math.floor(diffInMinutes / 10080)}w ago`;
    } else if (diffInMinutes < 525600) {
      return `${Math.floor(diffInMinutes / 43800)}m ago`;
    } else {
      return `${Math.floor(diffInMinutes / 525600)}y ago`;
    }
  } else {
    return "Offline";
  }
};
