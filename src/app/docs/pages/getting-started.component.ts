import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-docs-getting-started',
  templateUrl: './getting-started.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GettingStartedComponent {
  protected readonly install = `npm ci`;
  protected readonly serve = `npm start`;
  protected readonly build = `# For the web root
npm run build

# For the folder /architectui-angular-free/
npm run build:prod

# For any other folder
npm run build -- --base-href /admin/`;
  protected readonly quality = `npm test        # unit tests in Chrome with Karma
npm run lint    # ESLint`;
  protected readonly generate = `npx ng generate component DemoPages/Dashboards/my-dashboard --module=dashboards --skip-tests`;
}
