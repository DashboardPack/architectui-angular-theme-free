import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Chart } from 'chart.js';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { ChartsModule } from '../../../charts.module';
import { ChartjsComponent } from './chartjs.component';

describe('ChartjsComponent', () => {
  let fixture: ComponentFixture<ChartjsComponent>;
  let page: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ChartsModule],
      providers: [provideCharts(withDefaultRegisterables())],
    });
    fixture = TestBed.createComponent(ChartjsComponent);
    page = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('shows every chart example', () => {
    const types = Array.from(page.querySelectorAll('canvas'), canvas => (Chart.getChart(canvas)!.config as { type: string }).type);
    expect(types.sort()).toEqual(['bar', 'bar', 'bubble', 'doughnut', 'line', 'pie', 'polarArea', 'radar', 'scatter']);
  });

  it('redraws the chart after a click on any of its buttons', async () => {
    const update = spyOn(Chart.prototype, 'update').and.callThrough();
    const buttons = page.querySelectorAll<HTMLButtonElement>('.card-body button');
    expect(buttons.length).toBe(12);
    for (const button of buttons) {
      update.calls.reset();
      button.click();
      await fixture.whenStable();
      const canvas = button.closest('.card-body')!.querySelector('canvas')!;
      expect(update.calls.all().some(call => (call.object as Chart).canvas === canvas))
        .withContext(button.textContent!.trim()).toBeTrue();
    }
  });

  it('moves the legend of the pie chart', async () => {
    const pie = page.querySelector('app-pie-chart')!;
    const position = () => Chart.getChart(pie.querySelector('canvas')!)!.options.plugins!.legend!.position;
    const button = Array.from(pie.querySelectorAll('button')).find(b => b.textContent === 'Change Legend Position')!;
    expect(position()).toBe('top');
    button.click();
    await fixture.whenStable();
    expect(position()).toBe('left');
    button.click();
    await fixture.whenStable();
    expect(position()).toBe('top');
  });
});
