import { TestBed } from '@angular/core/testing';
import { SharedModule } from '../../../shared.module';
import { ThemeOptions } from '../../../theme-options';
import { MessagesBoxComponent } from './elements/messages-box/messages-box';
import { NotificationsBoxComponent } from './elements/notifications-box/notifications-box';
import { UserBoxComponent } from './elements/user-box/user-box.component';

describe('Header menus', () => {
  for (const component of [MessagesBoxComponent, NotificationsBoxComponent, UserBoxComponent]) {
    it(`${component.name} opens and moves with the arrow keys`, async () => {
      TestBed.configureTestingModule({
        declarations: [component],
        imports: [SharedModule],
        providers: [ThemeOptions],
      });
      const fixture = TestBed.createComponent<unknown>(component);
      await fixture.whenStable();
      const menu: HTMLElement = fixture.nativeElement;
      const press = async (key: string) => {
        const target = menu.contains(document.activeElement) ? document.activeElement! : menu.querySelector('.dropdown-toggle')!;
        target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
        await fixture.whenStable();
      };
      const items = Array.from(menu.querySelectorAll('.dropdown-item'));
      expect(menu.querySelector('.dropdown-toggle')!.getAttribute('aria-label')).toBeTruthy();

      await press('ArrowDown');
      expect(menu.querySelector('.dropdown-menu.show')).not.toBeNull();
      // The menu stays hidden until its position is known, and hidden entries cannot get the focus.
      while (getComputedStyle(items[0]).visibility === 'hidden') {
        await new Promise(resolve => setTimeout(resolve));
      }
      await press('ArrowDown');
      expect(document.activeElement).toBe(items[0]);
      await press('End');
      expect(document.activeElement).toBe(items[items.length - 1]);
      await press('Home');
      expect(document.activeElement).toBe(items[0]);
    });
  }
});
