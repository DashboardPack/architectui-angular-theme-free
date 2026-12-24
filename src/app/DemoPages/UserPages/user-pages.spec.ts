import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { UserPagesModule } from '../../user-pages.module';
import { ForgotPasswordBoxedComponent } from './forgot-password-boxed/forgot-password-boxed.component';
import { LoginBoxedComponent } from './login-boxed/login-boxed.component';
import { RegisterBoxedComponent } from './register-boxed/register-boxed.component';

describe('User pages', () => {
  const pages = [
    [LoginBoxedComponent, ['email', 'password']],
    [RegisterBoxedComponent, ['email', 'username', 'password', 'confirmPassword', 'acceptTerms']],
    [ForgotPasswordBoxedComponent, ['email']],
  ] as const;

  for (const [component, required] of pages) {
    it(`${component.name} marks empty and wrong fields after submitting`, async () => {
      TestBed.configureTestingModule({ imports: [UserPagesModule], providers: [provideRouter([])] });
      const fixture = TestBed.createComponent<unknown>(component);
      const page: HTMLElement = fixture.nativeElement;
      await fixture.whenStable();
      const submit = async () => {
        page.querySelector('form')!.dispatchEvent(new Event('submit'));
        await fixture.whenStable();
        return Array.from(page.querySelectorAll<HTMLInputElement>('.is-invalid'), field => field.name);
      };
      const fill = (name: string, value: string) => {
        const field = page.querySelector<HTMLInputElement>(`[name=${name}]`)!;
        if (field.type === 'checkbox') {
          field.click();
        } else {
          field.value = value;
          field.dispatchEvent(new Event('input'));
        }
      };

      expect(page.querySelectorAll('.is-invalid').length).toBe(0);
      expect(await submit()).toEqual([...required]);

      for (const name of required) {
        fill(name, name === 'email' ? 'nope' : 'secret');
      }
      expect(await submit()).toEqual(['email']);

      fill('email', 'jane@example.com');
      expect(await submit()).toEqual([]);

      if (component === RegisterBoxedComponent) {
        fill('confirmPassword', 'different');
        expect(await submit()).toEqual(['confirmPassword']);
      }
    });
  }
});
