import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TablesModule } from '../../tables.module';
import { RegularComponent } from './regular/regular.component';
import { TablesMainComponent } from './tables-main/tables-main.component';

describe('Table pages', () => {
  for (const [component, heading] of [[RegularComponent, 'Regular Tables'], [TablesMainComponent, 'Bootstrap 5 Tables']] as const) {
    it(`${heading} has one page heading`, async () => {
      TestBed.configureTestingModule({ imports: [TablesModule], providers: [provideRouter([])] });
      const fixture = TestBed.createComponent<unknown>(component);
      await fixture.whenStable();
      const headings = fixture.nativeElement.querySelectorAll('.page-title-heading');
      expect(headings.length).toBe(1);
      expect(headings[0].textContent).toContain(heading);
    });
  }
});
