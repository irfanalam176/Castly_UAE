// ─── Helpers ──────────────────────────────────────────────────────────────────

import { Message } from "../services/messageApi";

// Returns "Mon, Apr 21" or "Today" or "Yesterday"
export const getChatDateLable = (dateStr: string): string => {
  const date = new Date(dateStr);
  const now = new Date();

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  if (isToday) return 'Today';
  if (isYesterday) return 'Yesterday';

  // Older — show "Mon, Apr 21" or "Mon, Apr 21 2023" if different year
  const options: Intl.DateTimeFormatOptions =
    date.getFullYear() === now.getFullYear()
      ? { weekday: 'short', month: 'short', day: 'numeric' }
      : { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };

  return date.toLocaleDateString(undefined, options);
};

// Only show label when the DAY changes between messages
const shouldShowDateLabel = (current: Message, prev?: Message): boolean => {
  if (!prev) return true; // always show above first message

  const currentDate = new Date(current.createdAt);
  const prevDate = new Date(prev.createdAt);

  return (
    currentDate.getDate() !== prevDate.getDate() ||
    currentDate.getMonth() !== prevDate.getMonth() ||
    currentDate.getFullYear() !== prevDate.getFullYear()
  );
};