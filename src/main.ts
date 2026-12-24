import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

// Bootstrap's script reacts to the arrow and Escape keys in every .dropdown-menu and throws when the menu has no
// data-bs-toggle button. The menus of ng-bootstrap have none and handle these keys themselves.
const dropdown = window.bootstrap?.Dropdown;
if (dropdown) {
  const getInstance = dropdown.getOrCreateInstance;
  const none = { show() {}, _selectMenuItem() {}, _isShown: () => false };
  dropdown.getOrCreateInstance = (button, config) => button ? getInstance.call(dropdown, button, config) : none;
}

// Angular 22 is zoneless by default - no provideZoneChangeDetection() needed
platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
