/** How the site writes values in French. */

const EUROS = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });

/** Return an amount given in cents, such as « 12,50 € ». */
export function amount(cents) {
  return EUROS.format(cents / 100);
}
