import { classes } from './helpers.js';

const rows = [
  ['Billing API', 'success', 'Operational', '42 ms'],
  ['Search', 'warning', 'Degraded', '310 ms'],
  ['File uploads', 'danger', 'Outage', '—'],
  ['Webhooks', 'success', 'Operational', '88 ms'],
];

const table = ({ striped, hover, bordered, small, variant }) => `<div class="table-responsive">
  <table class="${classes('table', striped && 'table-striped', hover && 'table-hover', bordered && 'table-bordered', small && 'table-sm', variant && `table-${variant}`, 'align-middle')}">
    <thead>
      <tr><th scope="col">Service</th><th scope="col">Status</th><th scope="col" class="text-end">Latency</th></tr>
    </thead>
    <tbody>
      ${rows
        .map(
          ([name, state, label, latency]) =>
            `<tr><th scope="row">${name}</th><td><span class="status-dot status-dot-${state}">${label}</span></td><td class="text-end">${latency}</td></tr>`,
        )
        .join('')}
    </tbody>
  </table>
</div>`;

export default {
  title: 'Components/Table',
  tags: ['organism'],
  render: table,
  argTypes: {
    striped: { control: 'boolean' },
    hover: { control: 'boolean' },
    bordered: { control: 'boolean' },
    small: { control: 'boolean' },
    variant: { control: 'select', options: ['', 'light', 'dark', 'accent'] },
  },
  args: { striped: false, hover: false, bordered: false, small: false, variant: '' },
};

export const Default = {};
export const Striped = { args: { striped: true } };
export const Hover = { args: { hover: true } };
export const Bordered = { args: { bordered: true } };
export const Small = { args: { small: true } };

export const RowStates = {
  tags: ['state'],
  render: () => `<table class="table">
    <thead><tr><th scope="col">State</th><th scope="col">Meaning</th></tr></thead>
    <tbody>
      <tr class="table-active"><th scope="row">Active</th><td>The selected row.</td></tr>
      <tr class="table-success"><th scope="row">Success</th><td>Completed.</td></tr>
      <tr class="table-warning"><th scope="row">Warning</th><td>Needs attention.</td></tr>
      <tr class="table-danger"><th scope="row">Danger</th><td>Failed.</td></tr>
    </tbody>
  </table>`,
};
