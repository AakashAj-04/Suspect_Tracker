import { Component, Input, OnChanges, SimpleChanges, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Suspect } from '../../shared/models/suspect.model';
import { AnalyticsService } from '../../core/services/analytics';
import { RiskScoreComponent } from '../riskscore/risk-score.component';
import { CommonModule } from '@angular/common';
import Chart, { ChartConfiguration } from 'chart.js/auto';

@Component({
  selector: 'app-analytics',
  standalone: true,
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss',
  imports:[RiskScoreComponent,CommonModule]
})
export class AnalyticsComponent implements OnChanges, AfterViewInit {

  @Input() selectedSuspect: Suspect | null = null;
  
  @ViewChild('activityChart') activityChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('durationChart') durationChartRef!: ElementRef<HTMLCanvasElement>;

  private activityChart: Chart | null = null;
  private durationChart: Chart | null = null;

  constructor(private analyticsService: AnalyticsService) {}

  get riskScore(): number {
    if (!this.selectedSuspect) return 0;
    return this.analyticsService.calculateRiskScore(this.selectedSuspect);
  }

  ngAfterViewInit() {
    if (this.selectedSuspect) {
      this.updateCharts();
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedSuspect'] && !changes['selectedSuspect'].firstChange) {
      // Small timeout to let *ngIf render the canvas elements if they were completely hidden
      setTimeout(() => this.updateCharts(), 50);
    }
  }

  private updateCharts() {
    if (!this.selectedSuspect || !this.activityChartRef || !this.durationChartRef) return;

    this.renderActivityChart();
    this.renderDurationChart();
  }

  private renderActivityChart() {
    if (this.activityChart) {
      this.activityChart.destroy();
    }

    const tags = this.selectedSuspect!.movements.map(m => m.activityTag || 'Unknown');
    const tagCounts = tags.reduce((acc, tag) => {
      acc[tag] = (acc[tag] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const config: ChartConfiguration = {
      type: 'radar',
      data: {
        labels: Object.keys(tagCounts),
        datasets: [{
          label: 'Activity Breakdown',
          data: Object.values(tagCounts),
          backgroundColor: 'rgba(6, 182, 212, 0.4)',
          borderColor: '#06b6d4',
          pointBackgroundColor: '#3b82f6',
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          r: {
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
            pointLabels: { color: '#94a3b8' },
            ticks: { display: false }
          }
        }
      }
    };

    this.activityChart = new Chart(this.activityChartRef.nativeElement, config);
  }

  private renderDurationChart() {
    if (this.durationChart) {
      this.durationChart.destroy();
    }

    const labels = this.selectedSuspect!.movements.map((_, i) => `Stop ${i + 1}`);
    const data = this.selectedSuspect!.movements.map(m => m.durationMinutes);

    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Duration (mins)',
          data,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#94a3b8' }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#94a3b8' }
          }
        }
      }
    };

    this.durationChart = new Chart(this.durationChartRef.nativeElement, config);
  }
}