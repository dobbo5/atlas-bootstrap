import { capitalize, classes, row, themeColors } from './helpers.js';

const badge = ({ label, variant, pill, subtle }) => {
  const color = subtle ? `bg-${variant}-subtle text-${variant}-emphasis` : `text-bg-${variant}`;
  return `<span class="${classes('badge', color, pill && 'rounded-pill')}">${label}</span>`;
};

export default {
  title: 'Components/Badge',
  tags: ['atom'],
  render: badge,
  argTypes: {
    variant: { control: 'select', options: themeColors },
    pill: { control: 'boolean' },
    subtle: { control: 'boolean' },
  },
  args: { label: 'New', variant: 'primary', pill: false, subtle: false },
};

export const Default = {};

export const Variants = {
  render: (args) => row(...themeColors.map((variant) => badge({ ...args, variant, label: capitalize(variant) }))),
};

export const Subtle = {
  render: (args) => row(...themeColors.map((variant) => badge({ ...args, variant, subtle: true, label: capitalize(variant) }))),
};

export const Pill = { args: { pill: true, label: '12' } };

export const InContext = {
  render: (args) => `<h4>Reports ${badge(args)}</h4>
  <button type="button" class="btn btn-primary">Inbox <span class="badge text-bg-light ms-1">4</span></button>`,
};
