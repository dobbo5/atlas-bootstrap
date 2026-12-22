import { capitalize, classes, themeColors } from './helpers.js';

const listGroup = ({ flush, numbered }) => `<${numbered ? 'ol' : 'ul'} class="${classes('list-group', flush && 'list-group-flush', numbered && 'list-group-numbered')}">
  <li class="list-group-item">Overview</li>
  <li class="list-group-item active" aria-current="true">Members</li>
  <li class="list-group-item">Billing</li>
  <li class="list-group-item disabled" aria-disabled="true">Audit log</li>
</${numbered ? 'ol' : 'ul'}>`;

export default {
  title: 'Components/List group',
  tags: ['organism'],
  render: listGroup,
  argTypes: {
    flush: { control: 'boolean' },
    numbered: { control: 'boolean' },
  },
  args: { flush: false, numbered: false },
};

export const Default = {};

export const Flush = { args: { flush: true } };

export const Numbered = { args: { numbered: true } };

export const Variants = {
  render: () => `<ul class="list-group">
    ${themeColors.map((variant) => `<li class="list-group-item list-group-item-${variant}">${capitalize(variant)} item</li>`).join('')}
  </ul>`,
};
