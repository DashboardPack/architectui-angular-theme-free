import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CodeBlockComponent, CodeLanguage } from './code-block.component';

describe('CodeBlockComponent', () => {
  let fixture: ComponentFixture<CodeBlockComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({ declarations: [CodeBlockComponent] });
    fixture = TestBed.createComponent(CodeBlockComponent);
  });

  const samples: [CodeLanguage, string][] = [
    ['ts', "@Component({ /* … */ })\nexport class A {\n  data: number[] = [300, 500];\n  type = 'pie'; // default\n}"],
    ['html', '<!-- chart -->\n<canvas baseChart\n        class="chart"\n        [data]="chartData"\n        (click)="open(1)">\n</canvas>'],
    ['bash', 'npm run build -- --base-href /admin/   # 1 folder'],
    ['json', '{ "port": 4200, "open": true }'],
    ['scss', '.card { padding: 1.5rem; color: #033c73; }'],
    ['text', 'dist/<name>/browser'],
  ];

  for (const [lang, code] of samples) {
    it(`shows ${lang} code unchanged`, async () => {
      fixture.componentRef.setInput('lang', lang);
      fixture.componentRef.setInput('code', code);
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('code').textContent).toBe(code);
    });
  }
});
