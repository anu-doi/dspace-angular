import { Component } from '@angular/core';

@Component({
  selector: 'ds-cultural-sensitivity',
  templateUrl: './cultural-sensitivity.component.html',
  styleUrls: ['./cultural-sensitivity.component.scss'],
})

export class CulturalSensitivityComponent {
  isShow = false;


  toggleDisplay(): void {
    this.isShow = !this.isShow;
  }
}
