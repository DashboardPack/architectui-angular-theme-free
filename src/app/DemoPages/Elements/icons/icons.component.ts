import {Component, ChangeDetectionStrategy} from '@angular/core';

@Component({
  selector: 'app-icons',
  templateUrl: './icons.component.html',
  standalone: false,  changeDetection: ChangeDetectionStrategy.Eager,
  styles: []
})
export class IconsComponent {

  heading = 'Icons';
  subheading = 'Icons from Pe-icon-7-stroke and Font Awesome, with or without gradient colors.';
  icon = 'pe-7s-phone icon-gradient bg-night-fade';

  constructor() {
  }


}
