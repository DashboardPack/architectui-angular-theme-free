import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-docs-deployment',
  templateUrl: './deployment.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeploymentComponent {
  protected readonly buildRoot = `npm run build`;

  protected readonly buildSub = `# The folder /architectui-angular-free/
npm run build:prod

# Any other folder
npm run build -- --base-href /admin/`;

  protected readonly nginx = `location /architectui-angular-free/ {
    try_files $uri $uri/ /architectui-angular-free/index.html;
}`;

  protected readonly htaccess = `<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]
  RewriteRule ^ index.html [L]
</IfModule>`;
}
