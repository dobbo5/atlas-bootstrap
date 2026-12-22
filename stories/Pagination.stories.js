import { classes, stack } from './helpers.js';

const pagination = ({ size, align, current }) => {
  const item = (label, { active, disabled } = {}) =>
    `<li class="${classes('page-item', active && 'active', disabled && 'disabled')}"><a class="page-link" href="#"${active ? ' aria-current="page"' : ''}>${label}</a></li>`;
  return `<nav aria-label="Results pages">
    <ul class="${classes('pagination', size && `pagination-${size}`, align && `justify-content-${align}`, 'mb-0')}">
      ${item('Previous', { disabled: current === 1 })}
      ${[1, 2, 3].map((page) => item(page, { active: page === current })).join('')}
      ${item('Next', { disabled: current === 3 })}
    </ul>
  </nav>`;
};

export default {
  title: 'Components/Pagination',
  tags: ['organism'],
  render: pagination,
  argTypes: {
    size: { control: 'inline-radio', options: ['', 'sm', 'lg'] },
    align: { control: 'inline-radio', options: ['', 'center', 'end'] },
    current: { control: 'inline-radio', options: [1, 2, 3] },
  },
  args: { size: '', align: '', current: 2 },
};

export const Default = {};
export const FirstPage = { args: { current: 1 } };
export const Centered = { args: { align: 'center' } };
export const Sizes = {
  render: (args) => stack(...['sm', '', 'lg'].map((size) => pagination({ ...args, size }))),
};
