import { classes } from './helpers.js';

const dialog = ({ title, body, size, centered, scrollable }, { id }) => `<div class="${classes('modal-dialog', size && `modal-${size}`, centered && 'modal-dialog-centered', scrollable && 'modal-dialog-scrollable')}">
  <div class="modal-content">
    <div class="modal-header">
      <h1 class="modal-title fs-5" id="${id}-title">${title}</h1>
      <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
    </div>
    <div class="modal-body">${body}</div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
      <button type="button" class="btn btn-danger">Delete project</button>
    </div>
  </div>
</div>`;

const modal = (args, context) => `<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#${context.id}-modal">Open modal</button>
<div class="modal fade" id="${context.id}-modal" tabindex="-1" aria-labelledby="${context.id}-title" aria-hidden="true">
  ${dialog(args, context)}
</div>`;

export default {
  title: 'Components/Modal',
  tags: ['organism'],
  render: modal,
  argTypes: {
    size: { control: 'inline-radio', options: ['', 'sm', 'lg', 'xl'] },
    centered: { control: 'boolean' },
    scrollable: { control: 'boolean' },
  },
  args: { title: 'Delete this project?', body: 'This removes the project and its history.', size: '', centered: false, scrollable: false },
};

export const Default = {};

export const Open = {
  render: (args, context) => `<div class="modal d-block position-static" tabindex="-1" role="dialog" aria-labelledby="${context.id}-title">
    ${dialog(args, context)}
  </div>`,
};

export const Small = { args: { size: 'sm', centered: true } };

export const Large = { args: { size: 'lg' } };

export const Scrollable = {
  args: { scrollable: true, title: 'Terms of service', body: '<p>Section of the agreement shown to new workspaces.</p>'.repeat(30) },
};
