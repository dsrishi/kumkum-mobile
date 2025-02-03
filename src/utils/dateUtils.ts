export const formatMessageDate = (date: Date): string => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }
  if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }
  return date.toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric'
  });
};

export const groupMessagesByDate = (messages: any[]) => {
  const groups: { [key: string]: any[] } = {};
  
  messages.forEach(message => {
    const date = new Date(message.timestamp);
    const dateString = formatMessageDate(date);
    
    if (!groups[dateString]) {
      groups[dateString] = [];
    }
    groups[dateString].push(message);
  });
  
  return groups;
};
