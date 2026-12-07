// Formats time found on events for better readability
export function formatTime(dateString: string): string {
  const time = dateString.split('T')[1]; // '16:30:00'
  const [hourText, minuteText] = time.split(':');

  const hour24 = Number(hourText);
  const period = hour24 < 12 ? 'am' : 'pm';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;

  return `${hour12}:${minuteText}${period}`;
}
