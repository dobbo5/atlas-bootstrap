import { Toast } from 'bootstrap';
import { classes, stack, themeColors } from './helpers.js';

const toast = ({ title, message, variant }, { show = true } = {}) => `<div class="${classes('toast', show && 'show', variant && `text-bg-${variant} border-0`)}" role="status" aria-live="polite" aria-atomic="true">
  ${
    variant
      ? `<div class="d-flex">
    <div class="toast-body">${message}</div>
    <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
  </div>`
      : `<div class="toast-header">
    <strong class="me-auto">${title}</strong>
    <small class="text-body-secondary">just now</small>
    <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
  </div>
  <div class="toast-body">${message}</div>`
  }
</div>`;

export default {
  title: 'Components/Toast',
  tags: ['organism'],
  render: (args) => toast(args),
  argTypes: {
    variant: { control: 'select', options: ['', ...themeColors] },
  },
  args: { title: 'Atlas', message: 'Your changes have been saved.', variant: '' },
};

export const Default = {};

export const Colored = {
  render: () => stack(...['primary', 'success', 'danger'].map((variant) => toast({ variant, message: `A ${variant} notification.` }))),
};

export const Live = {
  render: (args) => {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `<button type="button" class="btn btn-primary mb-3">Show toast</button>${toast(args, { show: false })}`;
    wrapper.querySelector('button').addEventListener('click', () => {
      Toast.getOrCreateInstance(wrapper.querySelector('.toast')).show();
    });
    return wrapper;
  },
};
