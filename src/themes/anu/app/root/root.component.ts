import {
  AsyncPipe,
  NgClass,
} from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ThemedAdminSidebarComponent } from 'src/app/admin/admin-sidebar/themed-admin-sidebar.component';
import { ThemedBreadcrumbsComponent } from 'src/app/breadcrumbs/themed-breadcrumbs.component';
import { ThemedFooterComponent } from 'src/app/footer/themed-footer.component';
import { ThemedHeaderNavbarWrapperComponent } from 'src/app/header-nav-wrapper/themed-header-navbar-wrapper.component';
import { NotificationsBoardComponent } from 'src/app/notification-system/notifications-board/notifications-board.component';
import { LiveRegionComponent } from 'src/app/shared/live-region/live-region.component';
import { ThemedLoadingComponent } from 'src/app/shared/loading/themed-loading.component';
import { SystemWideAlertBannerComponent } from 'src/app/system-wide-alert/alert-banner/system-wide-alert-banner.component';

import { RootComponent as BaseComponent } from '../../../../app/root/root.component';
import { slideSidebarPadding } from '../../../../app/shared/animations/slide';
import { CulturalSensitivityComponent } from './cultural-sensitivity/cultural-sensitivity.component';

@Component({
  selector: 'ds-themed-root',
  // styleUrls: ['./root.component.scss'],
  styleUrls: ['../../../../app/root/root.component.scss'],
  templateUrl: './root.component.html',
  // templateUrl: '../../../../app/root/root.component.html',
  animations: [slideSidebarPadding],
  imports: [
    AsyncPipe,
    CulturalSensitivityComponent,
    LiveRegionComponent,
    NgClass,
    NotificationsBoardComponent,
    RouterOutlet,
    SystemWideAlertBannerComponent,
    ThemedAdminSidebarComponent,
    ThemedBreadcrumbsComponent,
    ThemedFooterComponent,
    ThemedHeaderNavbarWrapperComponent,
    ThemedLoadingComponent,
    TranslateModule,
  ],
})
export class RootComponent extends BaseComponent {

}
