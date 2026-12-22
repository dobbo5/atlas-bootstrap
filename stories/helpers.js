export const themeColors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark', 'accent'];

export const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

export const classes = (...names) => names.filter(Boolean).join(' ');

export const row = (...items) => `<div class="d-flex flex-wrap align-items-center gap-2">${items.join('')}</div>`;

export const stack = (...items) => `<div class="d-flex flex-column gap-3">${items.join('')}</div>`;
