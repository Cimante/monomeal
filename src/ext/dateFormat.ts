export function relativeTime(targetDate: Date) {
  const now = new Date();
  const diffDates = targetDate.getTime() - now.getTime();

  const diffSeconds = Math.round(diffDates / 1000);
  const diffMinutes = Math.round(diffSeconds / 60);
  const diffHours = Math.round(diffMinutes / 60);
  const diffDays = Math.round(diffHours / 24);

  const rtf = new Intl.RelativeTimeFormat('en-GB', { numeric: 'auto', style: 'short' });

  if (Math.abs(diffDays) >= 1) return rtf.format(diffDays, 'day');
  else if (Math.abs(diffHours) >= 1) return rtf.format(diffHours, 'hour');
  else if (Math.abs(diffMinutes) >= 1) return rtf.format(diffMinutes, 'minute');
  else return rtf.format(diffSeconds, 'second');
}

export const dateFormatter = (
  date: Date | number,
  dateStyle: 'full' | 'long' | 'medium' | 'short' = 'medium',
  timeStyle: 'full' | 'long' | 'medium' | 'short' = 'short'
) => {
  const f = new Intl.DateTimeFormat('en-GB', {
    dateStyle: dateStyle,
    timeStyle: timeStyle
  });

  return f.format(date);
};
