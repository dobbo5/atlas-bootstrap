import { classes, stack } from './helpers.js';

const select = ({ label, size, disabled, state, multiple }, { id }) => `<div>
  <label for="${id}-select" class="form-label">${label}</label>
  <select class="${classes('form-select', size && `form-select-${size}`, state && `is-${state}`)}" id="${id}-select"${multiple ? ' multiple' : ''}${disabled ? ' disabled' : ''}>
    <option selected>Europe</option>
    <option>North America</option>
    <option>Asia Pacific</option>
  </select>
  ${state === 'invalid' ? '<div class="invalid-feedback">Choose a region.</div>' : ''}
</div>`;

export default {
  title: 'Components/Select',
  tags: ['atom'],
  render: select,
  argTypes: {
    size: { control: 'inline-radio', options: ['', 'sm', 'lg'] },
    state: { control: 'inline-radio', options: ['', 'valid', 'invalid'] },
    disabled: { control: 'boolean' },
    multiple: { control: 'boolean' },
  },
  args: { label: 'Region', size: '', state: '', disabled: false, multiple: false },
};

export const Default = {};

export const Sizes = {
  render: (args, context) =>
    stack(...['sm', '', 'lg'].map((size) => select({ ...args, size, label: size ? `Size ${size}` : 'Default size' }, { id: `${context.id}-${size || 'md'}` }))),
};

export const States = {
  tags: ['state'],
  render: (args, context) =>
    stack(
      select({ ...args, label: 'Valid', state: 'valid' }, { id: `${context.id}-valid` }),
      select({ ...args, label: 'Invalid', state: 'invalid' }, { id: `${context.id}-invalid` }),
      select({ ...args, label: 'Disabled', disabled: true }, { id: `${context.id}-disabled` }),
    ),
};

export const Multiple = { args: { multiple: true, label: 'Regions' } };
