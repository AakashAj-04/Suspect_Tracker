import { Component, EventEmitter, Output, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { Suspect } from '../../shared/models/suspect.model';

import { SuspectService } from '../../core/services/suspect.service';

@Component({
  selector: 'app-suspect-list',
  standalone: true,
  imports: [],
  templateUrl: './suspect-list.component.html',
  styleUrl: './suspect-list.component.scss'
})
export class SuspectListComponent implements OnInit {

  @Output() suspectSelected = new EventEmitter<Suspect>();
  
  suspects: Suspect[] = [];
  loading = true;
  activeSuspectId: number | null = null;

  private suspectService = inject(SuspectService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.suspectService.getSuspects().subscribe(data => {
      this.suspects = data;
      this.loading = false;
      this.cdr.markForCheck();
    });
  }

  select(s: Suspect) {
    this.activeSuspectId = s.id;
    this.suspectSelected.emit(s);
  }
}