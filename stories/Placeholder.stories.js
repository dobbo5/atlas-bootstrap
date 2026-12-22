import { classes, stack } from './helpers.js';

const placeholder = ({ size, animation }) => `<p class="${classes('mb-0', animation && `placeholder-${animation}`)}" aria-hidden="true"><span class="${classes('placeholder col-8', size && `placeholder-${size}`)}"></span></p>`;

export default {
  title: 'Components/Placeholder',
  tags: ['atom'],
  render: placeholder,
  argTypes: {
    size: { control: 'inline-radio', options: ['', 'xs', 'sm', 'lg'] },
    animation: { control: 'inline-radio', options: ['', 'glow', 'wave'] },
  },
  args: { size: '', animation: 'glow' },
};

export const Default = {};

export const Sizes = {
  render: (args) => stack(...['xs', 'sm', '', 'lg'].map((size) => placeholder({ ...args, size }))),
};
