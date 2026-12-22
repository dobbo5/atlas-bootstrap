import { classes, row, themeColors } from './helpers.js';

const spinner = ({ type, variant, size }) => `<div class="${classes(`spinner-${type}`, variant && `text-${variant}`, size && `spinner-${type}-${size}`)}" role="status"><span class="visually-hidden">Loading…</span></div>`;

export default {
  title: 'Components/Spinner',
  tags: ['atom'],
  render: spinner,
  argTypes: {
    type: { control: 'inline-radio', options: ['border', 'grow'] },
    variant: { control: 'select', options: ['', ...themeColors] },
    size: { control: 'inline-radio', options: ['', 'sm'] },
  },
  args: { type: 'border', variant: 'primary', size: '' },
};

export const Default = {};

export const Grow = { args: { type: 'grow' } };

export const Variants = {
  render: (args) => row(...themeColors.map((variant) => spinner({ ...args, variant }))),
};

export const Sizes = {
  render: (args) => row(...['sm', ''].map((size) => spinner({ ...args, size }))),
};
