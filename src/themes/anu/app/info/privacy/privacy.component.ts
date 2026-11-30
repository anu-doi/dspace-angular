import { Component } from '@angular/core';

import { PrivacyComponent as BaseComponent } from '../../../../../app/info/privacy/privacy.component';
import { PrivacyContentComponent } from './privacy-content/privacy-content.component';


@Component({
  selector: 'ds-themed-privacy',
  // templateUrl: './privacy.component.html',
  templateUrl: '../../../../../app/info/privacy/privacy.component.html',
  styleUrls: ['../../../../../app/info/privacy/privacy.component.scss'],
  imports: [
    PrivacyContentComponent,
  ],
})
/**
 * Component displaying the Privacy Statement
 */
export class PrivacyComponent extends BaseComponent {
}
