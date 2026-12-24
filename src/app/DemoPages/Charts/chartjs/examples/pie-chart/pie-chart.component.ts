import { Component, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { ChartType, ChartConfiguration, ChartEvent, ActiveElement } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./pie-chart.component.scss']
})
export class PieChartComponent {
  public chartData: ChartConfiguration<'pie'>['data'] = {
    labels: ['Downloads', 'In Store Sales', 'Mail Sales'],
    datasets: [
      {
        data: [300, 500, 100],
        backgroundColor: ['rgba(255,99,132,0.2)', 'rgba(54,162,235,0.2)', 'rgba(255,205,86,0.2)'],
        borderColor: ['rgba(255,99,132,1)', 'rgba(54,162,235,1)', 'rgba(255,205,86,1)'],
        borderWidth: 1
      }
    ]
  };
  
  public pieChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      }
    }
  };
  
  public pieChartType: ChartType = 'pie';
  public pieChartPlugins = [];

  readonly chart = viewChild(BaseChartDirective);

  constructor() { }


  // events
  public chartClicked({ event, active }: { event?: ChartEvent, active?: object[] }): void {
  }

  public chartHovered({ event, active }: { event?: ChartEvent, active?: object[] }): void {
  }

  changeLabels() {
    const words = ['hen', 'variable', 'embryo', 'instal', 'pleasant', 'physical', 'bomber', 'army', 'add', 'film',
      'conductor', 'comfortable', 'flourish', 'establish', 'circumstance', 'chimney', 'crack', 'hall', 'energy',
      'treat', 'window', 'shareholder', 'division', 'disk', 'temptation', 'chord', 'left', 'hospital', 'beef',
      'patrol', 'satisfied', 'academy', 'acceptance', 'ivory', 'aquarium', 'building', 'store', 'replace', 'language',
      'redeem', 'honest', 'intention', 'silk', 'opera', 'sleep', 'innocent', 'ignore', 'suite', 'applaud', 'funny'];
    const randomWord = () => words[Math.trunc(Math.random() * words.length)];
    this.chartData.labels = Array.from({ length: this.chartData.labels!.length }, () => randomWord());
    this.chart()?.update();
  }

  addSlice() {
    this.chartData.labels!.push('New Slice');
    this.chartData.datasets[0].data.push(400);
    (this.chartData.datasets[0].backgroundColor as string[]).push('rgba(196,79,244,0.3)');
    this.chart()?.update();
  }

  removeSlice() {
    this.chartData.labels!.pop();
    this.chartData.datasets[0].data.pop();
    (this.chartData.datasets[0].backgroundColor as string[]).pop();
    this.chart()?.update();
  }

  changeLegendPosition() {
    const position = this.pieChartOptions?.plugins?.legend?.position === 'left' ? 'top' : 'left';
    // ng2-charts copies the options, so a new object is needed here; update() would not read the change.
    this.pieChartOptions = { ...this.pieChartOptions, plugins: { legend: { position } } };
  }
}
