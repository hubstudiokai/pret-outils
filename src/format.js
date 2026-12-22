/** How the site writes values in French. */

const EUROS = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });

/** Return an amount given in cents, such as « 12,50 € ». */
export function amount(cents) {
  return EUROS.format(cents / 100);
}

/** Return a date in French, such as « samedi 2 janvier 2027 ». */
export function date(isoDate) {
  const d = new Date(isoDate);
  const formatter = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  let formatted = formatter.format(d);
  if (d.getDate() === 1) {
    formatted = formatted.replace(' 1 ', ' 1er ');
  }
  return formatted;
}
