import { classes, stack } from './helpers.js';

const buttonGroup = ({ variant, size, vertical }) => {
  const group = classes(vertical ? 'btn-group-vertical' : 'btn-group', size && `btn-group-${size}`);
  const buttons = ['Day', 'Week', 'Month'].map((label) => `<button type="button" class="btn btn-${variant}">${label}</button>`).join('');
  return `<div class="${group}" role="group" aria-label="Date range">${buttons}</div>`;
};

export default {
  title: 'Components/Button group',
  tags: ['organism'],
  render: buttonGroup,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'outline-primary', 'outline-secondary', 'accent'] },
    size: { control: 'inline-radio', options: ['', 'sm', 'lg'] },
    vertical: { control: 'boolean' },
  },
  args: { variant: 'outline-primary', size: '', vertical: false },
};

export const Default = {};

export const Sizes = {
  render: (args) => stack(...['sm', '', 'lg'].map((size) => `<div>${buttonGroup({ ...args, size })}</div>`)),
};

export const Vertical = { args: { vertical: true } };

export const Toggle = {
  render: (args, { id }) => `<div class="btn-group" role="group" aria-label="View">
    ${['List', 'Board', 'Calendar']
      .map(
        (label, index) => `<input type="radio" class="btn-check" name="${id}-view" id="${id}-view-${index}" autocomplete="off"${index === 0 ? ' checked' : ''}>
    <label class="btn btn-outline-primary" for="${id}-view-${index}">${label}</label>`,
      )
      .join('')}
  </div>`,
};

export const Toolbar = {
  render: () => `<div class="btn-toolbar gap-2" role="toolbar" aria-label="Editor toolbar">
    <div class="btn-group" role="group" aria-label="History">
      <button type="button" class="btn btn-outline-secondary">Undo</button>
      <button type="button" class="btn btn-outline-secondary" disabled>Redo</button>
    </div>
    <div class="btn-group" role="group" aria-label="Publish">
      <button type="button" class="btn btn-primary">Publish</button>
    </div>
  </div>`,
};
