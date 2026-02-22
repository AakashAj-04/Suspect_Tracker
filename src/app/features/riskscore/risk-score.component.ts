import { Component, Input } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { Suspect } from '../../shared/models/suspect.model';
import { AnalyticsService } from '../../core/services/analytics';

@Component({
  selector: 'app-risk-score',
  standalone: true,
  imports: [NgIf,CommonModule],
  templateUrl: './risk-score.component.html',
  styleUrls: ['./risk-score.component.scss']
})
export class RiskScoreComponent {

  @Input() suspect: Suspect | null = null;

  constructor(private analyticsService: AnalyticsService) {}

  get score(): number {
    if (!this.suspect) return 0;
    return this.analyticsService.calculateRiskScore(this.suspect);
  }

  get riskCategory(): string {
    if (this.score > 70) return 'High';
    if (this.score > 40) return 'Medium';
    return 'Low';
  }

}