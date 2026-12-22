import { classes } from './helpers.js';

const collapse = ({ open }, { id }) => `<button type="button" class="btn btn-primary mb-3" data-bs-toggle="collapse" data-bs-target="#${id}-collapse" aria-expanded="${open}" aria-controls="${id}-collapse">Show details</button>
<div class="${classes('collapse', open && 'show')}" id="${id}-collapse">
  <div class="card card-body">Deployed from the main branch.</div>
</div>`;

export default {
  title: 'Components/Collapse',
  render: collapse,
  argTypes: {
    open: { control: 'boolean' },
  },
  args: { open: false },
};

export const Default = {};

export const Open = { args: { open: true } };
