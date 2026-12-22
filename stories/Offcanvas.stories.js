const panel = (placement, { id }, show) => `<div class="offcanvas offcanvas-${placement}${show ? ' show position-static' : ''}" tabindex="-1" id="${id}-offcanvas" aria-labelledby="${id}-title">
  <div class="offcanvas-header">
    <h5 class="offcanvas-title" id="${id}-title">Filters</h5>
    <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
  <div class="offcanvas-body">Filter projects by owner and status.</div>
</div>`;

export default {
  title: 'Components/Offcanvas',
  tags: ['organism'],
  render: ({ placement }, context) => `<button type="button" class="btn btn-primary" data-bs-toggle="offcanvas" data-bs-target="#${context.id}-offcanvas" aria-controls="${context.id}-offcanvas">Open panel</button>
${panel(placement, context, false)}`,
  argTypes: {
    placement: { control: 'inline-radio', options: ['start', 'end', 'top', 'bottom'] },
  },
  args: { placement: 'start' },
};

export const Default = {};

export const Open = { render: ({ placement }, context) => panel(placement, context, true) };
