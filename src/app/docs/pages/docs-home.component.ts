import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-docs-home',
  templateUrl: './docs-home.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocsHomeComponent {
  protected readonly quickStart = `npm ci          # installs the versions from package-lock.json
npm start       # dev server at http://localhost:4200
npm run build   # production build`;
}
