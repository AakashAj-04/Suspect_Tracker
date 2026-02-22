import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Suspect } from '../../shared/models/suspect.model';

@Injectable({
  providedIn: 'root'
})
export class SuspectService {
  private mockSuspects: Suspect[] = [
    {
      id: 1,
      name: 'Ravi Sharma',
      riskLevel: 'High',
      movements: [
        { timestamp: '2026-02-20T09:00:00', latitude: 19.0760, longitude: 72.8777, locationName: 'Dockyard Warehouse', durationMinutes: 35, activityTag: 'Meeting' },
        { timestamp: '2026-02-20T11:00:00', latitude: 19.0880, longitude: 72.8900, locationName: 'Bank Area', durationMinutes: 40, activityTag: 'Suspicious Stop' },
        { timestamp: '2026-02-20T13:30:00', latitude: 19.0990, longitude: 72.9100, locationName: 'BARC Trombay', durationMinutes: 10, activityTag: 'Reconnaissance' }
      ]
    },
    {
      id: 2,
      name: 'Imran Khan',
      riskLevel: 'Medium',
      movements: [
        { timestamp: '2026-02-20T08:30:00', latitude: 19.1200, longitude: 72.8400, locationName: 'Mall', durationMinutes: 25, activityTag: 'Shopping' },
        { timestamp: '2026-02-20T10:15:00', latitude: 19.1300, longitude: 72.8500, locationName: 'Cafe', durationMinutes: 45, activityTag: 'Meeting' }
      ]
    },
    {
      id: 3,
      name: 'Arjun Patel',
      riskLevel: 'Low',
      movements: [
        { timestamp: '2026-02-20T07:00:00', latitude: 19.0500, longitude: 72.8800, locationName: 'Gym', durationMinutes: 60, activityTag: 'Exercise' },
        { timestamp: '2026-02-20T09:30:00', latitude: 19.0600, longitude: 72.8900, locationName: 'Office', durationMinutes: 180, activityTag: 'Work' }
      ]
    },
    {
      id: 4,
      name: 'Sameer Verma',
      riskLevel: 'High',
      movements: [
        { timestamp: '2026-02-20T01:30:00', latitude: 19.1400, longitude: 72.9000, locationName: 'Restricted Zone', durationMinutes: 20, activityTag: 'Prohibited Entry' },
        { timestamp: '2026-02-20T03:00:00', latitude: 19.1500, longitude: 72.9100, locationName: 'Industrial Area', durationMinutes: 50, activityTag: 'Unknown' }
      ]
    },
    {
      id: 5,
      name: 'Vikram Singh',
      riskLevel: 'Medium',
      movements: [
        { timestamp: '2026-02-20T12:00:00', latitude: 19.0700, longitude: 72.8600, locationName: 'Metro Station', durationMinutes: 15, activityTag: 'Transit' },
        { timestamp: '2026-02-20T14:00:00', latitude: 19.0900, longitude: 72.8800, locationName: 'Hotel', durationMinutes: 120, activityTag: 'Rest' }
      ]
    }
  ];

  private suspectsSubject = new BehaviorSubject<Suspect[]>([]);
  public suspects$ = this.suspectsSubject.asObservable();

  private selectedSuspectSubject = new BehaviorSubject<Suspect | null>(null);
  public selectedSuspect$ = this.selectedSuspectSubject.asObservable();

  constructor() {
    of(this.mockSuspects).pipe(delay(500)).subscribe(data => {
      this.suspectsSubject.next(data);
    });
  }

  getSuspects(): Observable<Suspect[]> {
    return this.suspects$;
  }

  setSelectedSuspect(suspect: Suspect | null) {
    this.selectedSuspectSubject.next(suspect);
  }
}
