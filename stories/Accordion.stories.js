import { classes } from './helpers.js';

const accordion = ({ flush }, { id }) => `<div class="${classes('accordion', flush && 'accordion-flush')}" id="${id}-accordion">
  ${['Billing', 'Members', 'Security']
    .map(
      (label, index) => `<div class="accordion-item">
    <h2 class="accordion-header">
      <button class="${classes('accordion-button', index && 'collapsed')}" type="button" data-bs-toggle="collapse" data-bs-target="#${id}-panel-${index}" aria-expanded="${index === 0}" aria-controls="${id}-panel-${index}">${label}</button>
    </h2>
    <div id="${id}-panel-${index}" class="${classes('accordion-collapse collapse', !index && 'show')}" data-bs-parent="#${id}-accordion">
      <div class="accordion-body">${label} settings.</div>
    </div>
  </div>`,
    )
    .join('')}
</div>`;

export default {
  title: 'Components/Accordion',
  tags: ['organism'],
  render: accordion,
  argTypes: {
    flush: { control: 'boolean' },
  },
  args: { flush: false },
};

export const Default = {};

export const Flush = { args: { flush: true } };
