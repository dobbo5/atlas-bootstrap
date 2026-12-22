# Atlas design system

The Atlas in-house design system: [Bootstrap 5](https://getbootstrap.com/docs/5.3/) customised through Sass.

Storybook: https://dobbo5.github.io/atlas-bootstrap/

## Getting started

Requires Node 24 (see `.nvmrc`) and pnpm.

```sh
pnpm install
pnpm storybook        # http://localhost:6006
pnpm build-storybook  # static build in storybook-static/
```

## Structure

| Path | Content |
| --- | --- |
| `scss/atlas.scss` | Entry point, imports Bootstrap in the documented order |
| `scss/_variables.scss` | Light theme and global overrides |
| `scss/_variables-dark.scss` | Dark color mode overrides |
| `scss/_theme-colors.scss`, `scss/_theme-maps.scss` | The `accent` theme color |
| `scss/components/` | Atlas components |
| `stories/` | One story file per component |

## Using it

```js
import '@atlas/design-system/scss/atlas.scss';
import 'bootstrap'; // dropdowns, modals, tabs, toasts
```

Dark mode uses Bootstrap's [color modes](https://getbootstrap.com/docs/5.3/customize/color-modes/): set `data-bs-theme="dark"` on `<html>` or on any element.

To override a theme value, define the variable before importing `scss/atlas.scss` (Atlas variables are declared with `!default`). Bootstrap's `functions` must be imported first.

## A note on Sass

Keep `sass` on 1.x. Bootstrap 5.3 relies on features that Dart Sass 2 removed. The deprecation warnings it triggers on 1.x are silenced in `vite.config.js`.

## License

[MIT](LICENSE). Built on Bootstrap, see [NOTICE](NOTICE).
