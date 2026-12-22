import { Popover } from 'bootstrap';

export default {
  title: 'Components/Popover',
  tags: ['organism'],
  render: ({ placement }) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'p-5 text-center';
    wrapper.innerHTML = '<button type="button" class="btn btn-primary" data-bs-title="Storage" data-bs-content="4.2 GB of 10 GB used.">Show popover</button>';
    new Popover(wrapper.querySelector('button'), { container: wrapper, placement });
    return wrapper;
  },
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'right', 'bottom', 'left'] },
  },
  args: { placement: 'top' },
};

export const Default = {};

export const Open = {
  render: () => `<div class="popover position-static" role="tooltip">
    <h3 class="popover-header">Storage</h3>
    <div class="popover-body">4.2 GB of 10 GB used.</div>
  </div>`,
};
