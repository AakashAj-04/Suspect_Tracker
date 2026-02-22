import { Component, AfterViewInit, OnChanges, SimpleChanges, ViewChild, ElementRef } from '@angular/core';
import { Suspect } from '../../shared/models/suspect.model';
import { SuspectListComponent } from '../suspect/suspect-list.component';
import { MapComponent } from '../map/map.component';
import { TimelineComponent } from '../timeline/timeline.component';
import { AnalyticsComponent } from '../analytics/analytics.component';
import Chart, { ChartConfiguration } from 'chart.js/auto';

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
  private activityChart: Chart | null = null;
  private durationChart: Chart | null = null;

  @ViewChild('activityChartDashboard') activityChartCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('durationChartDashboard') durationChartCanvas!: ElementRef<HTMLCanvasElement>;

  onSuspectSelected(s: Suspect) {
    this.selectedSuspect = s;
    setTimeout(() => this.updateCharts(), 50);
  }

  private updateCharts() {
    if (!this.selectedSuspect) return;

    this.renderActivityChart();
    this.renderDurationChart();
  }

  private renderActivityChart() {
    if (!this.activityChartCanvas) return;
    const canvas = this.activityChartCanvas.nativeElement;

    if (this.activityChart) {
      this.activityChart.destroy();
    }

    const tags = this.selectedSuspect!.movements.map(m => m.activityTag || 'Unknown');
    const tagCounts = tags.reduce((acc, tag) => {
      acc[tag] = (acc[tag] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const config: ChartConfiguration = {
      type: 'doughnut',
      data: {
        labels: Object.keys(tagCounts),
        datasets: [{
          data: Object.values(tagCounts),
          backgroundColor: [
            'rgba(6, 182, 212, 0.8)',
            'rgba(59, 130, 246, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(239, 68, 68, 0.8)'
          ],
          borderColor: 'rgba(10, 14, 23, 1)',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { 
            display: true,
            position: 'right',
            labels: { color: '#94a3b8', font: { family: 'Inter', size: 11 } }
          }
        }
      }
    };

    this.activityChart = new Chart(canvas, config);
  }

  private renderDurationChart() {
    if (!this.durationChartCanvas) return;
    const canvas = this.durationChartCanvas.nativeElement;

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
        maintainAspectRatio: false,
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

    this.durationChart = new Chart(canvas, config);
  }
}