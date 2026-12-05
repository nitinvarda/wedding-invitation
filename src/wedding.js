// Edit the wedding details here. Countdown currently targets midnight IST.
export const wedding = {
  date: '2026-12-20',
  countdown: '2026-12-20T00:00:00+05:30',
  en: { bride: 'Ravali', groom: 'Akshith', initials: 'R & A', country: 'India', venue: 'Venue and ceremony time to be announced.' },
  te: { bride: 'రవళి', groom: 'అక్షిత్', initials: 'ర • అ', country: 'భారతదేశం', venue: 'వివాహ వేదిక, సుముహూర్తం త్వరలో తెలియజేయబడతాయి.' },
};

export function weddingDate(lang, full = false) {
  return new Intl.DateTimeFormat(lang === 'te' ? 'te-IN' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
    ...(full ? { weekday: 'long' } : {}),
  }).format(new Date(wedding.date + 'T00:00:00Z'));
}

export function calendarUrl(t) {
  const start = new Date(wedding.date + 'T00:00:00Z');
  const end = new Date(start.getTime() + 86400000);
  const compact = d => d.toISOString().slice(0, 10).replaceAll('-', '');
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE', text: `${t.bride} ${t.and} ${t.groom} — ${t.ceremony}`,
    dates: `${compact(start)}/${compact(end)}`, details: t.venue, location: t.country,
  });
}
