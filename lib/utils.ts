// Utility function to format dates without timezone issues
export const formatDateForDisplay = (dateString?: string): string => {
  if (!dateString) return '';
  
  // Parse the date as a local date (YYYY-MM-DD format)
  const [year, month, day] = dateString.split('T')[0].split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  });
};

/** Resolve a guest/driver name from `{ name }` or `{ first_name, last_name }` shapes. */
export const formatPersonName = (
  person?: { name?: string; first_name?: string; last_name?: string } | string | null
): string => {
  if (!person) return ''
  if (typeof person === 'string') return person.trim()
  if (person.name?.trim()) return person.name.trim()
  return `${person.first_name || ''} ${person.last_name || ''}`.trim()
}

/** Normalize JSONB name lists that may arrive as arrays, strings, or mixed shapes. */
export const normalizePersonList = (value: unknown): string[] => {
  let list: unknown = value
  if (typeof list === 'string') {
    const raw = list
    try {
      list = JSON.parse(raw)
    } catch {
      return raw.trim() ? [raw.trim()] : []
    }
  }
  if (!Array.isArray(list)) return []
  return list
    .map((entry) => formatPersonName(entry as { name?: string; first_name?: string; last_name?: string } | string))
    .filter(Boolean)
}

// Utility function to ensure date is stored in YYYY-MM-DD format
export const normalizeDateString = (dateString: string): string => {
  if (!dateString) return '';
  
  // If it's already in YYYY-MM-DD format, return as is
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return dateString;
  }
  
  // Otherwise, parse and format
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
};

