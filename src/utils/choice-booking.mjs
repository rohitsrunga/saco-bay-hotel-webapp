export const choiceBookingPage = 'https://www.choicehotels.com/maine/saco/choice-hotels/me066';

function isCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) return false;
  const date = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

export function choiceBookingUrl({ checkInDate, checkOutDate, adults, rooms } = {}) {
  const url = new URL(choiceBookingPage);
  if (isCalendarDate(checkInDate) && isCalendarDate(checkOutDate) && checkOutDate > checkInDate) {
    url.searchParams.set('checkInDate', checkInDate);
    url.searchParams.set('checkOutDate', checkOutDate);
  }
  for (const [key, value] of Object.entries({ adults, rooms })) {
    if (/^[1-9]\d?$/.test(value ?? '')) url.searchParams.set(key, value);
  }
  return url.href;
}
