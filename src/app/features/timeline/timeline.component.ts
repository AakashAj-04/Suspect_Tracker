import { Component, Input } from '@angular/core';
import { Suspect } from '../../shared/models/suspect.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports:[CommonModule],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss'
})
export class TimelineComponent {

  @Input() selectedSuspect: Suspect | null = null;

}