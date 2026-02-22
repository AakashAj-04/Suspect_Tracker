import { Injectable } from '@angular/core';
import { Suspect } from '../../shared/models/suspect.model';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {

  calculateRiskScore(suspect: Suspect): number {
    let score = 0;

    suspect.movements.forEach(m => {

      if (m.durationMinutes > 30) {
        score += 15;
      }

      const hour = new Date(m.timestamp).getHours();
      if (hour >= 1 && hour <= 4) {
        score += 20;
      }

      if (m.locationName.toLowerCase().includes('restricted')) {
        score += 30;
      }

    });

    return Math.min(score, 100);
  }
}