import { classes, stack, themeColors } from './helpers.js';

const progress = ({ value, variant, striped }) => `<div class="progress" role="progressbar" aria-label="Upload" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100">
  <div class="${classes('progress-bar', variant && `text-bg-${variant}`, striped && 'progress-bar-striped')}" style="width: ${value}%">${value}%</div>
</div>`;

export default {
  title: 'Components/Progress',
  tags: ['atom'],
  render: progress,
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
    variant: { control: 'select', options: ['', ...themeColors] },
    striped: { control: 'boolean' },
  },
  args: { value: 60, variant: '', striped: false },
};

export const Default = {};

export const Variants = {
  render: (args) => stack(...themeColors.map((variant) => progress({ ...args, variant }))),
};

export const Striped = { args: { striped: true } };
