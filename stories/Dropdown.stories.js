import { classes, row } from './helpers.js';

const menu = (show) => `<ul class="${classes('dropdown-menu', show && 'show position-static')}">
  <li><h6 class="dropdown-header">Project</h6></li>
  <li><a class="dropdown-item" href="#">Rename</a></li>
  <li><a class="dropdown-item active" aria-current="true" href="#">Duplicate</a></li>
  <li><a class="dropdown-item disabled" aria-disabled="true">Transfer</a></li>
  <li><hr class="dropdown-divider"></li>
  <li><a class="dropdown-item" href="#">Delete</a></li>
</ul>`;

const dropdown = ({ label, variant, size, direction, split }) => {
  const button = classes('btn', `btn-${variant}`, size && `btn-${size}`);
  const trigger = split
    ? `<button type="button" class="${button}">${label}</button>
  <button type="button" class="${button} dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false"><span class="visually-hidden">Toggle menu</span></button>`
    : `<button type="button" class="${button} dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">${label}</button>`;
  return `<div class="${classes(split && 'btn-group', direction)}">
  ${trigger}
  ${menu(false)}
</div>`;
};

export default {
  title: 'Components/Dropdown',
  tags: ['organism'],
  render: dropdown,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'outline-secondary', 'accent'] },
    size: { control: 'inline-radio', options: ['', 'sm', 'lg'] },
    direction: { control: 'select', options: ['dropdown', 'dropup', 'dropend', 'dropstart', 'dropdown-center'] },
    split: { control: 'boolean' },
  },
  args: { label: 'Actions', variant: 'outline-secondary', size: '', direction: 'dropdown', split: false },
};

export const Default = {};

export const Open = { render: () => menu(true) };

export const Split = { args: { split: true, variant: 'primary' } };

export const Sizes = {
  render: (args) => row(...['sm', '', 'lg'].map((size) => dropdown({ ...args, size }))),
};
