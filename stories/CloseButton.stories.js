const closeButton = ({ disabled }) => `<button type="button" class="btn-close" aria-label="Close"${disabled ? ' disabled' : ''}></button>`;

export default {
  title: 'Components/Close button',
  tags: ['atom'],
  render: closeButton,
  argTypes: {
    disabled: { control: 'boolean' },
  },
  args: { disabled: false },
};

export const Default = {};

export const Disabled = { args: { disabled: true } };
