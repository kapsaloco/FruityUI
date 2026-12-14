# FruityUI showcase

Run `npm ci` and `npm run dev` from the repository root to open the current components page. The component index groups examples by type and supports searching by name or CSS class. Open **Show code** under an example to copy its markup and see any setup it needs. Release notes live in the changelog. For behavior and app callbacks, see the [component contracts](../docs/components.md).

Run `npm run build:showcase` to build the offline showcase. Open `dist-showcase/offline/v1.3.0/fruity.html` directly in a browser and keep the whole `offline` directory together. Assets, styles, and scripts are embedded locally. The main reference marks new components in their categories. The **What’s new** button in the navigation opens the new examples and HTTP workflow, which uses local fixture data.

| Version | Pages |
| --- | --- |
| 1.3.0 | [All components](v1.3.0/fruity.html) and [new components and HTTP workflow](v1.3.0/new.html) |
| 1.2.0 | [Components](v1.2.0/fruity.html) and [file workflows](v1.2.0/workflow.html) |
| 1.1.3 | [Components](v1.1.3/fruity.html) and [file workflows](v1.1.3/workflow.html) |
| 1.1.2 | [Components](v1.1.2/fruity.html) and [file workflows](v1.1.2/workflow.html) |
| 1.1.1 | [Components](v1.1/fruity.html) and [file workflows](v1.1/workflow.html) |
| 1.0 | [Components](v1.0/fruity.html) and [file workflows](v1.0/workflow.html) |

The showcase consumes the shared styles and behavior from `src/`. Keep fixture logic and layout styles here. **Reduce background** switches the current component page from the illustrated wallpaper to the original gradient. The choice is saved where the browser allows local storage. Update [the changelog](../CHANGELOG.md) for user-visible changes. The current component page reads its changelog and version from the repository.
