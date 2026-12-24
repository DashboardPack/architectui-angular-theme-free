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
      { path: 'getting-started', component: GettingStartedComponent, title: 'Getting Started - Documentation' },
      { path: 'folder-structure', component: FolderStructureComponent, title: 'Folder Structure - Documentation' },
      { path: 'deployment', component: DeploymentComponent, title: 'Deployment - Documentation' },
      { path: 'layout-system', component: LayoutSystemComponent, title: 'Layout System - Documentation' },
      { path: 'theming', component: ThemingComponent, title: 'Theming - Documentation' },
      { path: 'state', component: StateSignalsComponent, title: 'State & Signals - Documentation' },
      { path: 'components', component: DocsComponentsComponent, title: 'Components - Documentation' },
      { path: 'charts', component: DocsChartsComponent, title: 'Charts - Documentation' },
      { path: 'tooling', component: ToolingComponent, title: 'Build & Tooling - Documentation' },
      { path: 'changelog', component: ChangelogComponent, title: 'Changelog - Documentation' },
      { path: '**', redirectTo: '' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DocsRoutingModule {}
