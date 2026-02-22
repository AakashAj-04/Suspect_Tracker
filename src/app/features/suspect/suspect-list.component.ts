import { Component, inject } from '@angular/core';
import { Suspect } from '../../shared/models/suspect.model';
import { SuspectService } from '../../core/services/suspect.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-suspect-list',
  standalone: true,
  imports: [],
  templateUrl: './suspect-list.component.html',
  styleUrl: './suspect-list.component.scss'
})
export class SuspectListComponent {
  
  private suspectService = inject(SuspectService);

  suspects = toSignal(this.suspectService.suspects$, { initialValue: [] });
  activeSuspectId: number | null = null;

  select(s: Suspect) {
    this.activeSuspectId = s.id;
    this.suspectService.setSelectedSuspect(s);
  }
}