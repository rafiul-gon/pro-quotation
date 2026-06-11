export function fmt(n: number): string {
  return '৳' + n.toLocaleString('en-IN');
}

export function generateQuotationNumber(): string {
  const now = new Date();
  const rand = Math.floor(Math.random() * 900 + 100);
  return (
    'PA-' +
    now.getFullYear() +
    String(now.getMonth() + 1).padStart(2, '0') +
    String(now.getDate()).padStart(2, '0') +
    '-' +
    rand
  );
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}
