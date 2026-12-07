const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// Date formatting utilities
export function formatDate(dateString: string): string {
  const datePart = dateString.split('T')[0]; // '2026-12-06'
  const [year, month, day] = datePart.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  const weekday = DAYS[date.getDay()];
  const monthName = MONTHS[month - 1];

  return `${weekday}\n${monthName} ${day}`;
}

// "2026-12-08" -> "Dec 8"
export function formatShortDate(dateString: string): string {
  const [, month, day] = dateString.split('T')[0].split('-').map(Number);
  return `${MONTHS[month - 1].slice(0, 3)} ${day}`;
}

// "2026-12-12T12:00:00" -> "Sat, Dec 12, 2026 - 12:00 PM"
// (format: DDD, MMM DD, YYYY - X:XX PM)
export function formatDateTime(dateString: string): string {
  const [datePart, timePart = '00:00'] = dateString.split('T'); // '2026-12-12', '12:00:00'
  const [year, month, day] = datePart.split('-').map(Number);
  const [hourText, minuteText] = timePart.split(':');

  // Built from the parts (not new Date(dateString)) so the time zone can't shift the day.
  const date = new Date(year, month - 1, day);
  const weekday = DAYS[date.getDay()].slice(0, 3); // 'Saturday' -> 'Sat'
  const monthName = MONTHS[month - 1].slice(0, 3); // 'December' -> 'Dec'
  const dayText = String(day).padStart(2, '0'); // DD: 5 -> '05'

  const hour24 = Number(hourText);
  const period = hour24 < 12 ? 'AM' : 'PM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12; // 0 -> 12 AM, 13 -> 1 PM

  return `${weekday}, ${monthName} ${dayText}, ${year} - ${hour12}:${minuteText} ${period}`;
}

// A date filter as short text: "Dec 8" for one day, "Dec 8 – Dec 12" for a range
export function formatDateRange(startDate: string, endDate: string | null): string {
  if (endDate === null || endDate === startDate) return formatShortDate(startDate);
  return `${formatShortDate(startDate)} – ${formatShortDate(endDate)}`;
}
