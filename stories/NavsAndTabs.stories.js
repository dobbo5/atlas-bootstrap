import { classes, stack } from './helpers.js';

const nav = ({ style, fill }) => `<ul class="${classes('nav', `nav-${style}`, fill && 'nav-fill')}">
  <li class="nav-item"><a class="nav-link active" aria-current="page" href="#">Overview</a></li>
  <li class="nav-item"><a class="nav-link" href="#">Members</a></li>
  <li class="nav-item"><a class="nav-link" href="#">Billing</a></li>
  <li class="nav-item"><a class="nav-link disabled" aria-disabled="true">Audit log</a></li>
</ul>`;

export default {
  title: 'Components/Navs and tabs',
  tags: ['organism'],
  render: nav,
  argTypes: {
    style: { control: 'inline-radio', options: ['tabs', 'pills', 'underline'] },
    fill: { control: 'boolean' },
  },
  args: { style: 'tabs', fill: false },
};

export const Tabs = {};

export const Pills = { args: { style: 'pills' } };

export const Underline = { args: { style: 'underline' } };

export const Variants = {
  render: () => stack(...['tabs', 'pills', 'underline'].map((style) => nav({ style }))),
};

export const TabPanels = {
  render: (args, { id }) => {
    const tabs = ['Profile', 'Security', 'Notifications'];
    return `<ul class="nav nav-tabs" role="tablist">
      ${tabs
        .map(
          (label, index) => `<li class="nav-item" role="presentation">
        <button class="nav-link${index === 0 ? ' active' : ''}" id="${id}-tab-${index}" data-bs-toggle="tab" data-bs-target="#${id}-pane-${index}" type="button" role="tab" aria-controls="${id}-pane-${index}" aria-selected="${index === 0}">${label}</button>
      </li>`,
        )
        .join('')}
    </ul>
    <div class="tab-content pt-3">
      ${tabs
        .map(
          (label, index) =>
            `<div class="tab-pane fade${index === 0 ? ' show active' : ''}" id="${id}-pane-${index}" role="tabpanel" aria-labelledby="${id}-tab-${index}" tabindex="0">${label} settings.</div>`,
        )
        .join('')}
    </div>`;
  },
};
