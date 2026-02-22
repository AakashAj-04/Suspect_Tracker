import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Suspect } from '../../../shared/models/suspect.model';
import { AnalyticsService } from '../../../core/services/analytics.service';

@Component({
  selector: 'app-risk-score',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './risk-score.component.html',
  styleUrls: ['./risk-score.component.scss']
})
export class RiskScoreComponent {

  suspect = input<Suspect | null>(null);

  constructor(private analyticsService: AnalyticsService) {}

  get score(): number {
    const s = this.suspect();
    if (!s) return 0;
    return this.analyticsService.calculateRiskScore(s);
  }

  get riskCategory(): string {
    if (this.score > 70) return 'High';
    if (this.score > 40) return 'Medium';
    return 'Low';
  }

}