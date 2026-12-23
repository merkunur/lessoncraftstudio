/** The colon after a label: French keeps a no-break space in front of it (fr-last, 2026-12-23). */
export const colon = (locale: string): string => (locale === 'fr' ? '\u00a0:' : ':');
