/**
 * Bootstrap's script reacts to the arrow and Escape keys in every .dropdown-menu and expects a data-bs-toggle button.
 * The menus of ng-bootstrap have none, so each of these keys would cause an error. Bootstrap also stops the arrow keys
 * before they arrive at ng-bootstrap, so moving between the entries is done here. ng-bootstrap handles all other keys.
 */
export function supportNgBootstrapMenus(): void {
  const dropdown = window.bootstrap?.Dropdown;
  if (!dropdown) {
    return;
  }
  const getInstance = dropdown.getOrCreateInstance;
  const none = {
    show() {},
    _isShown: () => false,
    _selectMenuItem({ key, target }: KeyboardEvent) {
      const entry = target as HTMLElement;
      const entries = Array.from(
        entry.closest('.dropdown-menu')!.querySelectorAll<HTMLElement>('.dropdown-item:not(.disabled, :disabled)'));
      const index = entries.indexOf(entry);
      if (index >= 0) {
        entries[index + (key === 'ArrowDown' ? 1 : -1)]?.focus();
      }
    },
  };
  dropdown.getOrCreateInstance = (button, config) => button ? getInstance.call(dropdown, button, config) : none;
}
