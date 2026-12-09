// Edit the wedding details here. Countdown currently targets midnight IST.
export const wedding = {
  date: '2026-12-20',
  sangeethDate: '2026-12-16',
  countdown: '2026-12-20T00:00:00+05:30',
  en: { bride: 'Ravali', groom: 'Akshith', initials: 'R & A', country: 'India', venue: 'Lakshmi Kalyana Mandam, Armoor Road, Kanteshwar, Nizamabad.', time: '10:43 AM', sangeethTime: '10:00 AM & 5:00 PM', sangeethVenue: 'SriNidhi Farms, Nadepalle, Telangana, India' },
};

export function formatDate(date, full = false) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
    ...(full ? { weekday: 'long' } : {}),
  }).format(new Date(date + 'T00:00:00Z'));
}

export function calendarUrl(t, event = {}) {
  const { date = wedding.date, title = t.ceremony, venue = t.venue } = event;
  const start = new Date(date + 'T00:00:00Z');
  const end = new Date(start.getTime() + 86400000);
  const compact = d => d.toISOString().slice(0, 10).replaceAll('-', '');
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE', text: `${t.bride} ${t.and} ${t.groom} — ${title}`,
    dates: `${compact(start)}/${compact(end)}`, details: venue, location: venue,
  });
}
