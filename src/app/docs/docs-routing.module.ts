import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DocsLayoutComponent } from './layout/docs-layout.component';
import { DocsHomeComponent } from './pages/docs-home.component';
import { GettingStartedComponent } from './pages/getting-started.component';
import { FolderStructureComponent } from './pages/folder-structure.component';
import { DeploymentComponent } from './pages/deployment.component';
import { LayoutSystemComponent } from './pages/layout-system.component';
import { ThemingComponent } from './pages/theming.component';
import { StateSignalsComponent } from './pages/state-signals.component';
import { DocsComponentsComponent } from './pages/docs-components.component';
import { DocsChartsComponent } from './pages/docs-charts.component';
import { ToolingComponent } from './pages/tooling.component';
import { ChangelogComponent } from './pages/changelog.component';

const routes: Routes = [
  {
    path: '',
    component: DocsLayoutComponent,
    children: [
      { path: '', component: DocsHomeComponent, title: 'Documentation' },
      { path: 'getting-started', component: GettingStartedComponent, title: 'Getting Started' },
      { path: 'folder-structure', component: FolderStructureComponent, title: 'Folder Structure' },
      { path: 'deployment', component: DeploymentComponent, title: 'Deployment' },
      { path: 'layout-system', component: LayoutSystemComponent, title: 'Layout System' },
      { path: 'theming', component: ThemingComponent, title: 'Theming' },
      { path: 'state', component: StateSignalsComponent, title: 'State & Signals' },
      { path: 'components', component: DocsComponentsComponent, title: 'Components' },
      { path: 'charts', component: DocsChartsComponent, title: 'Charts' },
      { path: 'tooling', component: ToolingComponent, title: 'Build & Tooling' },
      { path: 'changelog', component: ChangelogComponent, title: 'Changelog' },
      { path: '**', redirectTo: '' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DocsRoutingModule {}
