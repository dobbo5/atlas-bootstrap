import { capitalize, classes, stack, themeColors } from './helpers.js';

const alert = ({ variant, message, dismissible, heading }) => `<div class="${classes('alert', `alert-${variant}`, dismissible && 'alert-dismissible fade show', 'mb-0')}" role="alert">
  ${heading ? `<h4 class="alert-heading">${heading}</h4>` : ''}
  ${message}
  ${dismissible ? '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>' : ''}
</div>`;

export default {
  title: 'Components/Alert',
  tags: ['atom'],
  render: alert,
  argTypes: {
    variant: { control: 'select', options: themeColors },
    dismissible: { control: 'boolean' },
  },
  args: { variant: 'info', heading: '', message: 'Your export is being prepared. <a href="#" class="alert-link">View progress</a>.', dismissible: false },
};

export const Default = {};

export const Variants = {
  render: (args) => stack(...themeColors.map((variant) => alert({ ...args, variant, message: `${capitalize(variant)} alert with <a href="#" class="alert-link">a link</a>.` }))),
};

export const Dismissible = { args: { variant: 'warning', dismissible: true, message: 'Your trial ends in 3 days.' } };

export const WithHeading = { args: { variant: 'success', heading: 'Deployment complete', message: 'Version 2.4 is now live for all users.' } };
