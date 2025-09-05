// utils/dateUtils.ts

export const formatDate = (
  dateString: string,
  format: 'full' | 'short' | 'medium' = 'medium'
): string => {
  const date = new Date(dateString);

  const formatOptions: Record<'full' | 'short' | 'medium', Intl.DateTimeFormatOptions> = {
    full: {
      weekday: 'long' as const,
      year: 'numeric' as const,
      month: 'long' as const,
      day: 'numeric' as const,
    },
    medium: {
      year: 'numeric' as const,
      month: 'long' as const,
      day: 'numeric' as const,
    },
    short: {
      month: 'short' as const,
      day: 'numeric' as const,
      year: '2-digit' as const,
    },
  };

  return date.toLocaleDateString('en-US', formatOptions[format]);
};

export const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((date.getTime() - now.getTime()) / 1000); // future or past

  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

  const intervals = [
    { unit: 'year', seconds: 31536000 },
    { unit: 'month', seconds: 2592000 },
    { unit: 'week', seconds: 604800 },
    { unit: 'day', seconds: 86400 },
    { unit: 'hour', seconds: 3600 },
    { unit: 'minute', seconds: 60 },
  ] as const;

  for (const { unit, seconds } of intervals) {
    const interval = Math.floor(Math.abs(diffInSeconds) / seconds);
    if (interval >= 1) {
      return rtf.format(diffInSeconds > 0 ? interval : -interval, unit);
    }
  }

  return 'Just now';
};
