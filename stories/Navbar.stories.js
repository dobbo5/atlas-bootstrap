const navbar = (args, { id }) => `<nav class="navbar navbar-expand-md bg-body-tertiary" aria-label="Main">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Atlas</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#${id}-nav" aria-controls="${id}-nav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="${id}-nav">
      <ul class="navbar-nav">
        <li class="nav-item"><a class="nav-link active" aria-current="page" href="#">Projects</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Reports</a></li>
        <li class="nav-item"><a class="nav-link disabled" aria-disabled="true">Admin</a></li>
      </ul>
    </div>
  </div>
</nav>`;

export default {
  title: 'Components/Navbar',
  tags: ['organism'],
  render: navbar,
};

export const Default = {};
