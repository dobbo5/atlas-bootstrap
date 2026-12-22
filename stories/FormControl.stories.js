import { classes, stack } from './helpers.js';

const formControl = ({ label, placeholder, type, size, disabled, readonly, state, help }, { id }) => {
  const className = classes('form-control', size && `form-control-${size}`, state && `is-${state}`);
  const attributes = classes(disabled && 'disabled', readonly && 'readonly');
  const feedback = { valid: 'Looks good.', invalid: 'Enter a valid value.' }[state];
  return `<div>
    <label for="${id}-input" class="form-label">${label}</label>
    <input type="${type}" class="${className}" id="${id}-input" placeholder="${placeholder}" ${attributes}>
    ${feedback ? `<div class="${state}-feedback">${feedback}</div>` : ''}
    ${help ? `<div class="form-text">${help}</div>` : ''}
  </div>`;
};

export default {
  title: 'Components/Form control',
  tags: ['atom'],
  render: formControl,
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'password', 'number', 'search'] },
    size: { control: 'inline-radio', options: ['', 'sm', 'lg'] },
    state: { control: 'inline-radio', options: ['', 'valid', 'invalid'] },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
  },
  args: { label: 'Project name', placeholder: 'Northwind rollout', type: 'text', size: '', state: '', disabled: false, readonly: false, help: '' },
};

export const Default = {};

export const WithHelpText = { args: { help: 'Visible to everyone in your workspace.' } };

export const Sizes = {
  render: (args, context) =>
    stack(...['sm', '', 'lg'].map((size) => formControl({ ...args, size, label: size ? `Size ${size}` : 'Default size' }, { id: `${context.id}-${size || 'md'}` }))),
};

export const States = {
  tags: ['state'],
  render: (args, context) =>
    stack(
      formControl({ ...args, label: 'Valid', state: 'valid' }, { id: `${context.id}-valid` }),
      formControl({ ...args, label: 'Invalid', state: 'invalid' }, { id: `${context.id}-invalid` }),
      formControl({ ...args, label: 'Disabled', disabled: true }, { id: `${context.id}-disabled` }),
      formControl({ ...args, label: 'Read only', readonly: true }, { id: `${context.id}-readonly` }),
    ),
};

export const TextareaAndGroups = {
  render: (args, { id }) =>
    stack(
      `<div><label for="${id}-notes" class="form-label">Notes</label><textarea class="form-control" id="${id}-notes" rows="3"></textarea></div>`,
      `<div class="input-group"><span class="input-group-text">https://</span><input type="text" class="form-control" aria-label="Domain" placeholder="example.com"></div>`,
      `<div class="form-floating"><input type="email" class="form-control" id="${id}-floating" placeholder="name@example.com"><label for="${id}-floating">Email address</label></div>`,
    ),
};
