import { classes } from './helpers.js';

const card = ({ title, text, header, footer, border }) => `<div class="${classes('card', border && `border-${border}`)}" style="max-width: 22rem;">
  ${header ? `<div class="card-header">${header}</div>` : ''}
  <div class="card-body">
    <h5 class="card-title">${title}</h5>
    <p class="card-text">${text}</p>
    <a href="#" class="btn btn-primary">Open project</a>
  </div>
  ${footer ? `<div class="card-footer text-body-secondary">${footer}</div>` : ''}
</div>`;

export default {
  title: 'Components/Card',
  tags: ['organism'],
  render: card,
  argTypes: {
    border: { control: 'select', options: ['', 'primary', 'accent', 'success', 'danger'] },
  },
  args: { title: 'Website refresh', text: 'New marketing site, launching next quarter.', header: '', footer: '', border: '' },
};

export const Default = {};

export const WithHeaderAndFooter = { args: { header: 'Active project', footer: 'Updated 2 hours ago' } };

export const Bordered = { args: { border: 'accent' } };

export const Loading = {
  render: () => `<div class="card" style="max-width: 22rem;" aria-busy="true">
    <div class="card-body">
      <h5 class="card-title placeholder-glow"><span class="placeholder col-6"></span></h5>
      <p class="card-text placeholder-glow"><span class="placeholder col-7"></span> <span class="placeholder col-4"></span> <span class="placeholder col-8"></span></p>
      <a class="btn btn-primary disabled placeholder col-5" aria-disabled="true"></a>
    </div>
  </div>`,
};

export const Stats = {
  render: () => `<div class="row g-3">
    ${[
      ['Active users', '8,214'],
      ['Open tickets', '37'],
      ['Uptime', '99.98%'],
    ]
      .map(
        ([label, value]) => `<div class="col-sm-4"><div class="card stat-card h-100"><div class="card-body">
      <p class="stat-card-label">${label}</p>
      <p class="stat-card-value">${value}</p>
    </div></div></div>`,
      )
      .join('')}
  </div>`,
};
