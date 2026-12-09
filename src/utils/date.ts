/** Notes show dates as MM/YYYY, e.g. 11/2022. */
export const formatNoteDate = (date: Date) =>
  `${String(date.getUTCMonth() + 1).padStart(2, '0')}/${date.getUTCFullYear()}`;
