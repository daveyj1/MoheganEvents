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

export function formatDate(dateString: string): string {
  const datePart = dateString.split('T')[0]; // '2026-12-06'
  const [year, month, day] = datePart.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  const weekday = DAYS[date.getDay()];
  const monthName = MONTHS[month - 1];

  return `${weekday} ${monthName} ${day}`;
}
