import { Tooltip } from 'bootstrap';

export default {
  title: 'Components/Tooltip',
  tags: ['atom'],
  render: ({ placement }) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'p-5 text-center';
    wrapper.innerHTML = '<button type="button" class="btn btn-outline-secondary" data-bs-title="Copy to clipboard">Hover me</button>';
    new Tooltip(wrapper.querySelector('button'), { container: wrapper, placement });
    return wrapper;
  },
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'right', 'bottom', 'left'] },
  },
  args: { placement: 'top' },
};

export const Default = {};

export const Open = {
  render: () => `<div class="tooltip show position-static d-inline-block" role="tooltip"><div class="tooltip-inner">Copy to clipboard</div></div>`,
};
