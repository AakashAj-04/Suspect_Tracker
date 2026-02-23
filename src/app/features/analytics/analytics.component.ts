import { Component, input, effect, ViewChild, ElementRef } from '@angular/core';
import { Suspect } from '../../shared/models/suspect.model';
import { RiskScoreComponent } from './riskscore/risk-score.component';


@Component({
  selector: 'app-analytics',
  standalone: true,
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss',
  imports: [RiskScoreComponent]
})
export class AnalyticsComponent {
  selectedSuspect = input<Suspect | null>(null);
}
