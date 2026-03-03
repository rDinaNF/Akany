// src/utils/date.js
export function formatDateToDDMMYYYY(isoDate) {
  if (!isoDate) return '';
  // accepte 'YYYY-MM-DD' ou ISO complet 'YYYY-MM-DDTHH:mm:ss...'
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate; // fallback si format inattendu
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
}