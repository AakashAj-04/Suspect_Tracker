import { Component, AfterViewInit, input, effect } from '@angular/core';
import * as L from 'leaflet';
import { Suspect } from '../../shared/models/suspect.model';

@Component({
  selector: 'app-map',
  standalone: true,
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss']
})
export class MapComponent implements AfterViewInit {

  selectedSuspect = input<Suspect | null>(null);

  private map!: L.Map;
  private layerGroup!: L.LayerGroup;

  constructor() {
    effect(() => {
      const suspect = this.selectedSuspect();
      this.updateMapContent(suspect);
    });
  }

  ngAfterViewInit() {
    this.map = L.map('map', {
      zoomControl: false
    }).setView([19.0760, 72.8777], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map);

    this.layerGroup = L.layerGroup().addTo(this.map);

    setTimeout(() => {
      this.map.invalidateSize();
    }, 200);
  }

  private updateMapContent(suspect: Suspect | null) {
    if (!this.map) return;
    this.layerGroup.clearLayers();

    if (!suspect || suspect.movements.length === 0) return;

    const coords = suspect.movements
      .map(m => [m.latitude, m.longitude]) as L.LatLngExpression[];

    const polyline = L.polyline(coords, { 
      color: '#06b6d4',
      weight: 3,
      opacity: 0.8,
      dashArray: '5, 10',
      lineCap: 'round'
    });
    
    this.layerGroup.addLayer(polyline);

    suspect.movements.forEach((movement, index) => {
      const isLast = index === suspect.movements.length - 1;
      
      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `<div class="marker-core ${isLast ? 'pulse' : ''}"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      L.marker([movement.latitude, movement.longitude], { icon: customIcon })
        .bindPopup(`<b>${movement.locationName}</b><br>${movement.activityTag || 'Unknown Activity'} (${movement.durationMinutes} mins)`)
        .addTo(this.layerGroup);
    });

    this.map.fitBounds(polyline.getBounds(), { padding: [50, 50] });
  }
}