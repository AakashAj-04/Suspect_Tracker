import { Component, EventEmitter, Output, OnInit, inject } from '@angular/core';
import { Suspect } from '../../shared/models/suspect.model';
import { CommonModule } from '@angular/common';
import { SuspectService } from '../../core/services/suspect.service';

@Component({
  selector: 'app-suspect-list',
  standalone: true,
  imports:[CommonModule],
  templateUrl: './suspect-list.component.html',
  styleUrl: './suspect-list.component.scss'
})
export class SuspectListComponent implements OnInit {

  @Output() suspectSelected = new EventEmitter<Suspect>();
  
  suspects: Suspect[] = [];
  loading = true;

  private suspectService = inject(SuspectService);

  ngOnInit() {
    this.suspectService.getSuspects().subscribe(data => {
      this.suspects = data;
      this.loading = false;
      // Optionally auto-select the first one
      if (this.suspects.length > 0) {
        this.select(this.suspects[0]);
      }
    });
  }

  select(s: Suspect) {
    this.suspectSelected.emit(s);
  }
}