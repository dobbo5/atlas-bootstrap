const range = ({ label, disabled }, { id }) => `<label for="${id}-range" class="form-label">${label}</label>
<input type="range" class="form-range" id="${id}-range"${disabled ? ' disabled' : ''}>`;

export default {
  title: 'Components/Range',
  tags: ['atom'],
  render: range,
  argTypes: {
    disabled: { control: 'boolean' },
  },
  args: { label: 'Volume', disabled: false },
};

export const Default = {};

export const Disabled = { args: { disabled: true } };
