# ArchitectUI Angular Free - Project Documentation

This file explains how the template is put together and how to extend it. The same topics, with live examples, are in the app itself under `/docs`. Installation and deployment are covered in [README.md](README.md) and [SERVER-CONFIG.md](SERVER-CONFIG.md).

## Technical stack

| Area | Package |
|------|---------|
| Framework | Angular 22.3, zoneless, NgModule-based (`standalone: false`) |
| Language | TypeScript 6.0 (Angular 22 requires `>=6.0 <6.1`) |
| UI | Bootstrap 5.3.9 from npm with SCSS overrides, ng-bootstrap 21 |
| State | NgRx Store 22 for the header and sidebar theme, Angular signals for layout switches |
| Charts | Chart.js 4.6 with ng2-charts 11 |
| Icons | Font Awesome 7 Free, Pe-icon-7-stroke |
| Build and dev server | `@angular/build` 22.3 (esbuild and Vite), no webpack |
| Linting | ESLint 10 flat config with angular-eslint |
| Tests | Karma and Jasmine through `@angular/build:karma` |

The exact versions are in `package.json` and `package-lock.json`.

## Project structure

```
src/
├── app/
│   ├── app.module.ts            # Root module: layout components, NgRx store
│   ├── app-routing.module.ts    # All page routes, with their browser titles
│   ├── page-title.strategy.ts   # Turns the route title into the browser title
│   ├── bootstrap-dropdown.ts    # Lets the arrow keys work in the menus of ng-bootstrap
│   ├── components.barrel.ts     # Exports the page components for the routing module
│   ├── theme-options.ts         # Layout switches as signals
│   ├── shared.module.ts         # Common modules and <app-page-title>
│   ├── *.module.ts              # One feature module per page group
│   ├── Layout/
│   │   ├── base-layout/         # Header, sidebar, footer
│   │   ├── pages-layout/        # Empty shell for login, register, forgot password
│   │   └── Components/          # header, sidebar, footer, page-title
│   ├── DemoPages/               # The pages, grouped by feature module
│   ├── ThemeOptions/store/      # NgRx state, actions, reducer and ConfigService
│   └── docs/                    # The lazy-loaded /docs section
├── assets/
│   ├── base.scss                # Bootstrap import order and all style partials
│   ├── themes/                  # Bootstrap variables of the template
│   ├── layout/                  # Header, sidebar, footer and responsive styles
│   ├── elements/ components/ widgets/ pages/ utils/
│   └── images/
├── environments/
└── styles.scss                  # Global styles entry
```

## Add a page

1. Generate the component. The Angular CLI adds it to the `declarations` of the module you name:

   ```bash
   npx ng generate component DemoPages/Dashboards/my-dashboard --module=dashboards --skip-tests
   ```

   Without `--skip-tests` the CLI also writes a test. That test fails as soon as the page uses `<app-page-title>` or a chart, until you add `SharedModule` and `BaseChartDirective` to its `imports`.

2. Export it in `src/app/components.barrel.ts`:

   ```ts
   export { MyDashboardComponent } from './DemoPages/Dashboards/my-dashboard/my-dashboard.component';
   ```

3. Import it in `src/app/app-routing.module.ts` together with the other components and add a route to the children of `BaseLayoutComponent`. `title` becomes the browser title, `extraParameter` is the sidebar menu that opens with the page:

   ```ts
   {path: 'dashboards/my-dashboard', title: 'My Dashboard', component: MyDashboardComponent, data: {extraParameter: 'dashboardsMenu'}},
   ```

4. Fill the component and its template. `DashboardsModule` already imports `BaseChartDirective`; other feature modules need that import before they can use `baseChart`.

   ```ts
   import { Component } from '@angular/core';
   import { ChartConfiguration } from 'chart.js';

   @Component({
     selector: 'app-my-dashboard',
     templateUrl: './my-dashboard.component.html',
     standalone: false
   })
   export class MyDashboardComponent {
     chartData: ChartConfiguration<'line'>['data'] = {
       labels: ['January', 'February', 'March', 'April'],
       datasets: [{
         data: [65, 59, 80, 81],
         label: 'Sales',
         fill: true,
         tension: 0.4,
         backgroundColor: 'rgba(102, 126, 234, 0.2)',
         borderColor: '#667eea'
       }]
     };

     chartOptions: ChartConfiguration<'line'>['options'] = {
       responsive: true,
       plugins: { legend: { position: 'bottom' } }
     };
   }
   ```

   ```html
   <app-page-title
     heading="My Dashboard"
     subheading="Overview of key metrics"
     icon="pe-7s-graph icon-gradient bg-tempting-azure">
   </app-page-title>

   <div class="row">
     <div class="col-md-6 col-xl-3">
       <div class="card mb-3 widget-content bg-midnight-bloom">
         <div class="widget-content-wrapper text-white">
           <div class="widget-content-left">
             <div class="widget-heading">Total Sales</div>
             <div class="widget-subheading">Last month</div>
           </div>
           <div class="widget-content-right">
             <div class="widget-numbers"><span>$15,692</span></div>
           </div>
         </div>
       </div>
     </div>
     <div class="col-md-12 col-lg-6">
       <div class="card mb-3">
         <div class="card-header">Sales Overview</div>
         <div class="card-body">
           <canvas baseChart type="line" [data]="chartData" [options]="chartOptions"></canvas>
         </div>
       </div>
     </div>
   </div>
   ```

## Add a sidebar entry

The menu is plain HTML in `src/app/Layout/Components/sidebar/sidebar.component.html`. A single link:

```html
<div class="vsm-item">
  <a routerLink="/dashboards/my-dashboard" routerLinkActive="active-item" class="vsm-link" (click)="onNavigate()">
    <i class="vsm-icon pe-7s-graph"></i>
    <span class="vsm-title">My Dashboard</span>
  </a>
</div>
```

A group that opens and closes. The name (`reportsMenu`) is free; use the same name as `extraParameter` in the routes of the group so that the group is open when one of its pages loads:

```html
<div class="vsm-item has-sub" [class.vsm-open]="openMenus.includes('reportsMenu')">
  <a href="javascript:void(0);" class="vsm-link" (click)="toggleSubmenu('reportsMenu')">
    <i class="vsm-icon pe-7s-note2"></i>
    <span class="vsm-title">Reports</span>
    <i class="vsm-arrow"></i>
  </a>
  <div class="vsm-dropdown" [class.vsm-dropdown-show]="openMenus.includes('reportsMenu')">
    <div class="vsm-list">
      <div class="vsm-item">
        <a routerLink="/dashboards/my-dashboard" routerLinkActive="active-item" class="vsm-link" (click)="onNavigate()">
          <span class="vsm-title">Sales</span>
        </a>
      </div>
    </div>
  </div>
</div>
```

## Forms

`SharedModule` exports `FormsModule` and `ReactiveFormsModule`, so every feature module can use both. A reactive form with Bootstrap validation styles:

```ts
import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  standalone: false
})
export class UserFormComponent {
  private formBuilder = inject(FormBuilder);

  submitted = false;

  form = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]]
  });

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      return;
    }
    // Send this.form.getRawValue() to your API.
  }
}
```

```html
<form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
  <div class="mb-3">
    <label class="form-label" for="name">Name</label>
    <input id="name" type="text" class="form-control" formControlName="name"
           [class.is-invalid]="submitted && form.controls.name.invalid">
    <div class="invalid-feedback">Name is required.</div>
  </div>
  <div class="mb-3">
    <label class="form-label" for="email">Email</label>
    <input id="email" type="email" class="form-control" formControlName="email"
           [class.is-invalid]="submitted && form.controls.email.invalid">
    <div class="invalid-feedback">Enter a valid email address.</div>
  </div>
  <button type="submit" class="btn btn-primary">Save</button>
</form>
```

## State

The app runs without zone.js. Values that change after an event outside a template listener (a timer, an HTTP response) must be signals or go through the `async` pipe, otherwise the view does not update.

- **Layout switches** (`src/app/theme-options.ts`) are signals: `toggleSidebar`, `toggleSidebarMobile`, `sidebarHover`, `toggleHeaderMobile`, `toggleFixedFooter`. Inject `ThemeOptions`, read with `toggleSidebar()`, write with `toggleSidebar.set(true)`.
- **Header and sidebar theme** are CSS classes in the NgRx store. Inject `ConfigService` and call `updateConfig()`. The values last until the page is reloaded; save them yourself if they should survive that.

```ts
import { Component } from '@angular/core';
import { ConfigService } from '../../../ThemeOptions/store/config.service';

@Component({
  selector: 'app-theme-switch',
  template: '<button type="button" class="btn btn-primary" (click)="applyTheme()">Dark sidebar</button>',
  standalone: false
})
export class ThemeSwitchComponent {
  constructor(private config: ConfigService) {}

  applyTheme(): void {
    this.config.updateConfig({ sidebarTheme: 'bg-dark text-lighter' });
  }
}
```

## Styles

`src/assets/base.scss` loads Bootstrap in this order: functions, the template's variables, Bootstrap's variables, maps, mixins, components, utilities, then the template's own partials. Change colors, spacing and component variables in `src/assets/themes/blue-alt/_variables.scss`; `$brand` is the primary color. To keep a second color scheme, copy the `blue-alt` folder and point `src/assets/themes/_layout-variables.scss` to the copy.

Sass compiles with the version that comes with `@angular/build`; the project does not need its own `sass` package. Bootstrap 5.3 still uses Sass `@import`, which prints deprecation warnings during the build. They do not affect the result.

## Configuration

- `angular.json`: builders, asset paths and size budgets (2 MB warning and 5 MB error for the initial bundle, 6 KB and 10 KB per component style).
- `tsconfig.json`: ES2022, `moduleResolution: bundler`. TypeScript `strict` is off, Angular's `strictTemplates`, `strictInjectionParameters` and `strictInputAccessModifiers` are on.
- `eslint.config.js`: flat config. `npm run lint` checks TypeScript and templates.
- `.browserslistrc`: browsers the CSS and JavaScript are built for (last two versions of Chrome, Edge, Firefox and Safari, plus Firefox ESR).

There is no end-to-end test runner; the `e2e` script only prints a note.
