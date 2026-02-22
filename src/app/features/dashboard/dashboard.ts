import { Component } from '@angular/core';
import { Suspect } from '../../shared/models/suspect.model';
import { SuspectListComponent } from '../suspect/suspect-list.component'  ;
import { MapComponent } from '../map/map.component';
import { TimelineComponent } from '../timeline/timeline.component';
import { AnalyticsComponent } from '../analytics/analytics.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    SuspectListComponent,
    MapComponent,
    TimelineComponent,
    AnalyticsComponent
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent {

  selectedSuspect: Suspect | null = null;

  onSuspectSelected(s: Suspect) {
    this.selectedSuspect = s;
  }
}