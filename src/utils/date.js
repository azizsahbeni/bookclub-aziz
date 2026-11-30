const MOIS = ["JAN", "FÉV", "MARS", "AVR", "MAI", "JUIN", "JUIL", "AOÛT", "SEPT", "OCT", "NOV", "DÉC"];

// date au format "2026-11-28"
export const monthShort = (date) => MOIS[Number(date.slice(5, 7)) - 1];
export const dayNumber = (date) => Number(date.slice(8, 10));
