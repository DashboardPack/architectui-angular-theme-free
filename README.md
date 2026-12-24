# ArchitectUI Angular - Free Admin Dashboard Template

**A modern, responsive admin dashboard template built with Angular 22, Bootstrap 5, and Chart.js**

ArchitectUI Angular is a professional admin dashboard template perfect for building modern web applications, SaaS platforms, and administrative interfaces. This free version provides a solid foundation with essential components and features to get your project started quickly.

## Features

- **Angular 22 Zoneless** - Built with the latest Angular framework, fully zoneless for maximum performance
- **Bootstrap 5.3.9** - Loaded directly from npm with theme variable overrides; no vendored copy to maintain
- **Font Awesome 7** - Latest icon set via `@fortawesome/fontawesome-free@7`, no v4 compatibility shim
- **Interactive Charts** - Powered by Chart.js 4 with ng2-charts 11
- **NgRx State Management** - Centralized, type-safe state management for theme configuration
- **Angular Signals everywhere** - Shared UI state and `viewChild()` queries use signals for true zoneless reactivity
- **TypeScript 6.0** - Type-safe development experience
- **Vite + esbuild build** - Fast dev server and builds via `@angular/build`; zero webpack in the dependency tree
- **ESLint 10 (flat config)** - Modern code linting via `eslint.config.js` with angular-eslint
- **Mobile Responsive** - Optimized for all device sizes
- **No zone.js** - Change detection runs on signals; the polyfills bundle stays under 1 KB
- **Clean security audit** - `npm audit` reports 0 vulnerabilities

## What's Included

- **Dashboard Analytics** - Interactive dashboard with charts and widgets
- **UI Elements** - Buttons, cards, dropdowns, icons, timeline, and more
- **Components** - Tabs, accordions, modals, pagination, progress bars, tooltips, popovers
- **Form Elements** - Complete form controls and layouts
- **Data Tables** - Responsive table components
- **Charts** - Line, bar, pie, doughnut, radar, polar area, bubble, and scatter charts
- **User Pages** - Login, register, and password recovery pages
- **Responsive Layout** - Header, sidebar, footer layout system
- **In-App Documentation** - Lazy-loaded `/docs` section covering setup, structure, theming, state, components, charts, and tooling

## Live Demo

Check out the live demo: **[ArchitectUI Angular Free Demo](https://demo.dashboardpack.com/architectui-angular-free/)**

## Preview

![ArchitectUI Angular Dashboard Template](./architectui-angular-dashboard.webp)

## Quick Start

### Prerequisites

- Node.js `^22.22.3`, `^24.15.0`, or `>=26` (the versions Angular 22 supports)
- npm (comes with Node.js). The Angular CLI is part of the project, a global installation is not needed

### Installation

1. Clone the repository:
```bash
git clone https://github.com/DashboardPack/architectui-angular-theme-free.git
cd architectui-angular-theme-free
```

2. Install the versions from `package-lock.json`:
```bash
npm ci
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

### Build for Production

```bash
npm run build
```

The finished files are in `dist/architectui-angular-free/browser/`.

## Development Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start the development server at http://localhost:4200 |
| `npm run build` | Production build for the web root |
| `npm run build:prod` | Production build for the folder `/architectui-angular-free/` |
| `npm test` | Run the unit tests in Chrome with Karma |
| `npm run lint` | Check TypeScript and templates with ESLint |
| `npx ng generate component <name>` | Generate a new component |

## Production Deployment

Build for the address the app will have:

| Where the app lives | Command |
|---------------------|---------|
| Web root, `https://yourdomain.com/` | `npm run build` |
| The folder `/architectui-angular-free/`, like the demo | `npm run build:prod` |
| Any other folder, for example `/admin/` | `npm run build -- --base-href /admin/` |

Upload everything inside `dist/architectui-angular-free/browser/`:

```
├── .htaccess        # sends unknown addresses to index.html (Apache)
├── index.html
├── favicon.ico
├── main-*.js, chunk-*.js, polyfills-*.js, scripts-*.js
├── styles-*.css
├── assets/
└── media/
```

The server has to answer unknown addresses with `index.html`, otherwise a reload on an inner page gives 404. On Apache the included `.htaccess` does that. On Nginx:

```nginx
location /architectui-angular-free/ {
    try_files $uri $uri/ /architectui-angular-free/index.html;
}
```

[SERVER-CONFIG.md](SERVER-CONFIG.md) has complete examples for Apache, Nginx, Express and IIS.

## Project Structure

```
src/
├── app/
│   ├── DemoPages/           # Main application pages
│   │   ├── Dashboards/      # Dashboard components
│   │   ├── Elements/        # UI elements
│   │   ├── Components/      # Interactive components
│   │   ├── Forms/           # Form components
│   │   ├── Tables/          # Table components
│   │   ├── Charts/          # Chart components
│   │   ├── Widgets/         # Chart boxes
│   │   └── UserPages/       # Authentication pages
│   ├── Layout/              # Layout components (header, sidebar, footer)
│   ├── ThemeOptions/        # Header and sidebar theme (NgRx store)
│   ├── docs/                # In-app documentation
│   └── *.module.ts          # Feature modules
├── assets/                  # Images and SCSS
└── environments/            # Environment configurations
```

[PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md) explains how to add pages, menu entries and forms and how to change the colors.

## Browser Support

- **Chrome** (latest)
- **Firefox** (latest)
- **Safari** (latest)
- **Edge** (latest)

## Resources & Related Templates

### More Admin Dashboards
- [Free Bootstrap Admin Dashboard Templates](https://colorlib.com/wp/free-bootstrap-admin-dashboard-templates/) at [Colorlib](https://colorlib.com)

### Professional Versions
- **ArchitectUI Angular Pro** - [Get the Pro Version](https://dashboardpack.com/theme-details/architectui-angular-pro/) - Premium version with advanced components, more pages, and premium support
- **React Version** - [ArchitectUI React](https://dashboardpack.com/theme-details/architectui-dashboard-react-pro/)
- **Vue Version** - [ArchitectUI Vue](https://dashboardpack.com/theme-details/architectui-dashboard-vue-pro/)
- **HTML/jQuery Version** - [ArchitectUI HTML](https://dashboardpack.com/theme-details/architectui-dashboard-html-pro/)

### DashboardPack
Visit [DashboardPack.com](https://dashboardpack.com) for more premium admin dashboard templates and themes for various frameworks and technologies.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the full change history.

The current release is 3.5.0 (December 2026): Angular 22.3, a lockfile, a browser title for every page, better keyboard use, and fixes for the sidebar on small screens, the chart examples, the login forms, the Apache file and the documentation.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For questions and support:
- Check the [issues page](../../issues) for common problems and solutions
- Visit [DashboardPack](https://dashboardpack.com) for premium support options

---

Made with care by the DashboardPack team. Built on the foundation of Angular, Bootstrap, and modern web technologies.
