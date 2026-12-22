import { classes, stack } from './helpers.js';

const check = ({ type, label, checked, disabled, inline, state }, { id, name = id }) => `<div class="${classes('form-check', inline && 'form-check-inline')}">
  <input class="${classes('form-check-input', state && `is-${state}`)}" type="${type}" name="${name}" id="${id}"${checked ? ' checked' : ''}${disabled ? ' disabled' : ''}>
  <label class="form-check-label" for="${id}">${label}</label>
</div>`;

const base = { type: 'checkbox', checked: false, disabled: false, inline: false, state: '' };

export default {
  title: 'Components/Checks and radios',
  tags: ['atom'],
  render: check,
  argTypes: {
    type: { control: 'inline-radio', options: ['checkbox', 'radio'] },
    state: { control: 'inline-radio', options: ['', 'valid', 'invalid'] },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    inline: { control: 'boolean' },
  },
  args: { ...base, label: 'Email me a weekly summary' },
};

export const Checkbox = {};

export const CheckboxStates = {
  tags: ['state'],
  render: (args, { id }) => {
    const html = stack(
      check({ ...base, label: 'Unchecked' }, { id: `${id}-a` }),
      check({ ...base, label: 'Checked', checked: true }, { id: `${id}-b` }),
      check({ ...base, label: 'Indeterminate' }, { id: `${id}-c` }),
      check({ ...base, label: 'Invalid', state: 'invalid' }, { id: `${id}-d` }),
      check({ ...base, label: 'Disabled', disabled: true }, { id: `${id}-e` }),
      check({ ...base, label: 'Disabled and checked', disabled: true, checked: true }, { id: `${id}-f` }),
    );
    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    wrapper.querySelector(`#${CSS.escape(`${id}-c`)}`).indeterminate = true;
    return wrapper;
  },
};

export const Radios = {
  render: (args, { id }) => `<fieldset>
    <legend class="fs-6">Billing period</legend>
    ${check({ ...base, type: 'radio', label: 'Monthly', checked: true }, { id: `${id}-monthly`, name: id })}
    ${check({ ...base, type: 'radio', label: 'Yearly' }, { id: `${id}-yearly`, name: id })}
    ${check({ ...base, type: 'radio', label: 'Custom (contact sales)', disabled: true }, { id: `${id}-custom`, name: id })}
  </fieldset>`,
};

export const Inline = {
  render: (args, { id }) =>
    `<div>${['Design', 'Engineering', 'Support'].map((label, index) => check({ ...base, label, inline: true }, { id: `${id}-${index}` })).join('')}</div>`,
};
