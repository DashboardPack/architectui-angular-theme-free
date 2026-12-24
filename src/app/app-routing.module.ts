import {NgModule} from '@angular/core';
import {Routes, RouterModule, TitleStrategy} from '@angular/router';

import {BaseLayoutComponent} from './Layout/base-layout/base-layout.component';
import {PagesLayoutComponent} from './Layout/pages-layout/pages-layout.component';
import {PageTitleStrategy} from './page-title.strategy';

// Import all components from barrel file
import {
  // Dashboard components
  AnalyticsComponent,
  
  // Elements components
  StandardComponent,
  DropdownsComponent,
  CardsComponent,
  ListGroupsComponent,
  TimelineComponent,
  IconsComponent,
  
  // Components
  AccordionsComponent,
  TabsComponent,
  CarouselComponent,
  ModalsComponent,
  PaginationComponent,
  ProgressBarComponent,
  TooltipsPopoversComponent,
  
  // Form components
  ControlsComponent,
  LayoutComponent,
  
  // Table components
  RegularComponent,
  TablesMainComponent,
  
  // Widget components
  ChartBoxes3Component,
  
  // User pages components
  ForgotPasswordBoxedComponent,
  LoginBoxedComponent,
  RegisterBoxedComponent,

  // Chart components  
  ChartjsComponent
} from './components.barrel';

const routes: Routes = [
  {
    path: '',
    component: BaseLayoutComponent,
    children: [
      // Dashboards
      {path: '', redirectTo: '/dashboards/analytics', pathMatch: 'full'},
      {path: 'dashboards/analytics', title: 'Analytics Dashboard', component: AnalyticsComponent, data: {extraParameter: 'dashboardsMenu'}},

      // Elements
      {path: 'elements/buttons-standard', title: 'Buttons', component: StandardComponent, data: {extraParameter: 'elementsMenu'}},
      {path: 'elements/dropdowns', title: 'Dropdowns', component: DropdownsComponent, data: {extraParameter: 'elementsMenu'}},
      {path: 'elements/icons', title: 'Icons', component: IconsComponent, data: {extraParameter: 'elementsMenu'}},
      {path: 'elements/cards', title: 'Cards', component: CardsComponent, data: {extraParameter: 'elementsMenu'}},
      {path: 'elements/list-group', title: 'List Groups', component: ListGroupsComponent, data: {extraParameter: 'elementsMenu'}},
      {path: 'elements/timeline', title: 'Timeline', component: TimelineComponent, data: {extraParameter: 'elementsMenu'}},

      // Components
      {path: 'components/tabs', title: 'Tabs', component: TabsComponent, data: {extraParameter: 'componentsMenu'}},
      {path: 'components/accordions', title: 'Accordions', component: AccordionsComponent, data: {extraParameter: 'componentsMenu'}},
      {path: 'components/carousel', title: 'Carousel', component: CarouselComponent, data: {extraParameter: 'componentsMenu'}},
      {path: 'components/modals', title: 'Modals', component: ModalsComponent, data: {extraParameter: 'componentsMenu'}},
      {path: 'components/pagination', title: 'Pagination', component: PaginationComponent, data: {extraParameter: 'componentsMenu'}},
      {path: 'components/progress-bar', title: 'Progress Bar', component: ProgressBarComponent, data: {extraParameter: 'componentsMenu'}},
      {path: 'components/tooltips-popovers', title: 'Tooltips & Popovers', component: TooltipsPopoversComponent, data: {extraParameter: 'componentsMenu'}},

      // Charts
      {path: 'charts/chartjs', title: 'Charts', component: ChartjsComponent, data: {extraParameter: 'chartsMenu'}},

      // Forms
      {path: 'forms/controls', title: 'Form Controls', component: ControlsComponent, data: {extraParameter: 'formsMenu'}},
      {path: 'forms/layouts', title: 'Form Layouts', component: LayoutComponent, data: {extraParameter: 'formsMenu'}},

      // Tables
      {path: 'tables/regular', title: 'Regular Tables', component: RegularComponent, data: {extraParameter: 'tablesMenu'}},
      {path: 'tables/bootstrap', title: 'Bootstrap Tables', component: TablesMainComponent, data: {extraParameter: 'tablesMenu'}},

      // Widgets
      {path: 'widgets/chart-boxes-3', title: 'Chart Boxes', component: ChartBoxes3Component, data: {extraParameter: 'widgetsMenu'}},
    ]
  },
  {
    path: '',
    component: PagesLayoutComponent,
    children: [
      // User Pages
      {path: 'pages/login-boxed', title: 'Login', component: LoginBoxedComponent, data: {extraParameter: ''}},
      {path: 'pages/register-boxed', title: 'Register', component: RegisterBoxedComponent, data: {extraParameter: ''}},
      {path: 'pages/forgot-password-boxed', title: 'Forgot Password', component: ForgotPasswordBoxedComponent, data: {extraParameter: ''}},
    ]
  },
  {
    // Documentation section — lazy-loaded so it stays out of the initial bundle
    path: 'docs',
    loadChildren: () => import('./docs/docs.module').then(m => m.DocsModule)
  },
  {path: '**', redirectTo: ''}
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled',
    anchorScrolling: 'enabled'
  })],
  exports: [RouterModule],
  providers: [
    {provide: TitleStrategy, useClass: PageTitleStrategy}
  ]
})
export class AppRoutingModule {
}