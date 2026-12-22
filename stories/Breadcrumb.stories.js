export default {
  title: 'Components/Breadcrumb',
  tags: ['organism'],
  render: () => `<nav aria-label="Breadcrumb">
  <ol class="breadcrumb mb-0">
    <li class="breadcrumb-item"><a href="#">Home</a></li>
    <li class="breadcrumb-item"><a href="#">Projects</a></li>
    <li class="breadcrumb-item active" aria-current="page">Website refresh</li>
  </ol>
</nav>`,
};

export const Default = {};
