export const cn = (...classes) => classes.filter(Boolean).join(' ');

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export const formatNumber = (num, decimals = 1) => {
  if (num == null || Number.isNaN(num)) return '0';
  return Number(num).toFixed(decimals);
};

export const getInitials = (name = '') => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const getPriorityColor = (priority) => {
  const colors = {
    high: 'var(--danger)',
    medium: 'var(--warning)',
    low: 'var(--success)',
  };
  return colors[priority] || colors.medium;
};

export const getPriorityLabel = (priority) => {
  const labels = { high: 'High', medium: 'Medium', low: 'Low' };
  return labels[priority] || 'Medium';
};

export const downloadJSON = (data, filename = 'export.json') => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
