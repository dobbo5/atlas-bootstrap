import { stack } from './helpers.js';

const toggle = ({ label, checked, disabled, reverse }, { id }) => `<div class="form-check form-switch${reverse ? ' form-check-reverse' : ''}">
  <input class="form-check-input" type="checkbox" role="switch" id="${id}-switch"${checked ? ' checked' : ''}${disabled ? ' disabled' : ''}>
  <label class="form-check-label" for="${id}-switch">${label}</label>
</div>`;

export default {
  title: 'Components/Switch',
  tags: ['atom'],
  render: toggle,
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    reverse: { control: 'boolean' },
  },
  args: { label: 'Notifications', checked: false, disabled: false, reverse: false },
};

export const Default = {};

export const States = {
  tags: ['state'],
  render: (args, context) =>
    stack(
      toggle({ label: 'Off' }, { id: `${context.id}-off` }),
      toggle({ label: 'On', checked: true }, { id: `${context.id}-on` }),
      toggle({ label: 'Disabled off', disabled: true }, { id: `${context.id}-disabled-off` }),
      toggle({ label: 'Disabled on', disabled: true, checked: true }, { id: `${context.id}-disabled-on` }),
    ),
};

export const Reverse = { args: { reverse: true } };
