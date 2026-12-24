import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { SharedModule } from '../../../shared.module';
import { ConfigService } from '../../../ThemeOptions/store/config.service';
import { ThemeOptions } from '../../../theme-options';
import { SidebarComponent } from './sidebar.component';

describe('SidebarComponent', () => {
  let fixture: ComponentFixture<SidebarComponent>;
  let options: ThemeOptions;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [SidebarComponent],
      imports: [SharedModule],
      providers: [
        provideRouter([]),
        ThemeOptions,
        { provide: ConfigService, useValue: { config$: of({ headerTheme: '', sidebarTheme: '' }) } },
        { provide: ActivatedRoute, useValue: { snapshot: { firstChild: { data: { extraParameter: 'tablesMenu' } } } } },
      ],
    });
    fixture = TestBed.createComponent(SidebarComponent);
    options = TestBed.inject(ThemeOptions);
    await fixture.whenStable();
  });

  it('closes after a click on a page link on a small screen', () => {
    spyOnProperty(window, 'innerWidth').and.returnValue(390);
    options.toggleSidebarMobile.set(true);
    options.sidebarHover.set(true);
    fixture.componentInstance.onNavigate();
    expect(options.toggleSidebarMobile()).toBeFalse();
    expect(options.sidebarHover()).toBeFalse();
  });

  it('keeps the links of closed menus out of the tab order', () => {
    const menus = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.vsm-dropdown'));
    const visible = menus.filter(menu => getComputedStyle(menu).visibility === 'visible');
    expect(menus.length).toBeGreaterThan(1);
    expect(visible.length).toBe(1);
    expect(visible[0].textContent).toContain('Regular Tables');
  });
});
