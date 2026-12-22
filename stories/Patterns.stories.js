export default {
  title: 'Patterns/Page building blocks',
};

export const PageHeader = {
  render: () => `<header class="page-header">
    <div>
      <h1 class="page-header-title">Projects</h1>
      <p class="page-header-description">Everything your team is working on.</p>
    </div>
    <button type="button" class="btn btn-primary">New project</button>
  </header>`,
};

export const EmptyState = {
  render: () => `<div class="empty-state">
    <h2 class="h5">No projects yet</h2>
    <p class="text-body-secondary">Create a project to start tracking work.</p>
    <button type="button" class="btn btn-primary">New project</button>
  </div>`,
};

export const StatusDots = {
  render: () => `<div class="d-flex flex-wrap gap-4">
    <span class="status-dot">Unknown</span>
    <span class="status-dot status-dot-success">Operational</span>
    <span class="status-dot status-dot-warning">Degraded</span>
    <span class="status-dot status-dot-danger">Outage</span>
    <span class="status-dot status-dot-info">Maintenance</span>
  </div>`,
};
