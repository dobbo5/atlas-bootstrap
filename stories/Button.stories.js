import { capitalize, classes, row, stack, themeColors } from './helpers.js';

const button = ({ label, variant, outline, size, disabled, active }) => {
  const className = classes('btn', `btn-${outline ? 'outline-' : ''}${variant}`, size && `btn-${size}`, active && 'active');
  return `<button type="button" class="${className}"${active ? ' aria-pressed="true"' : ''}${disabled ? ' disabled' : ''}>${label}</button>`;
};

export default {
  title: 'Components/Button',
  tags: ['atom'],
  render: button,
  argTypes: {
    variant: { control: 'select', options: [...themeColors, 'link'] },
    size: { control: 'inline-radio', options: ['', 'sm', 'lg'] },
    outline: { control: 'boolean' },
    disabled: { control: 'boolean' },
    active: { control: 'boolean' },
  },
  args: { label: 'Save changes', variant: 'primary', size: '', outline: false, disabled: false, active: false },
};

export const Primary = {};

export const Variants = {
  render: (args) => row(...[...themeColors, 'link'].map((variant) => button({ ...args, variant, label: capitalize(variant) }))),
};

export const Outline = {
  render: (args) => row(...themeColors.map((variant) => button({ ...args, variant, outline: true, label: capitalize(variant) }))),
};

export const Sizes = {
  render: (args) =>
    row(button({ ...args, size: 'sm', label: 'Small' }), button({ ...args, label: 'Default' }), button({ ...args, size: 'lg', label: 'Large' })),
};

export const States = {
  tags: ['state'],
  render: (args) =>
    stack(
      row(button({ ...args, label: 'Default' }), button({ ...args, label: 'Active', active: true }), button({ ...args, label: 'Disabled', disabled: true })),
      row(
        button({ ...args, outline: true, label: 'Default' }),
        button({ ...args, outline: true, label: 'Active', active: true }),
        button({ ...args, outline: true, label: 'Disabled', disabled: true }),
      ),
      row(`<button type="button" class="btn btn-primary" disabled>
        <span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
        <span role="status">Saving…</span>
      </button>`),
    ),
};
