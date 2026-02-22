import { Component, Input, AfterViewInit, OnChanges } from '@angular/core';
import * as L from 'leaflet';
import { Suspect } from '../../shared/models/suspect.model';

@Component({
  selector: 'app-map',
  standalone: true,
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss']
})
export class MapComponent implements AfterViewInit, OnChanges {

  @Input() selectedSuspect: Suspect | null = null;

  private map!: L.Map;
  private layerGroup!: L.LayerGroup;

  ngAfterViewInit() {
    this.map = L.map('map', {
      zoomControl: false // Custom controls or positioning can be done later
    }).setView([19.0760, 72.8777], 13);

    // Premium Dark Mode Map Tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; CartoDB',
      maxZoom: 19
    }).addTo(this.map);

    this.layerGroup = L.layerGroup().addTo(this.map);

    // Important for grid layouts to prevent broken tiles
    setTimeout(() => {
      this.map.invalidateSize();
    }, 200);
  }

  ngOnChanges() {
    if (!this.map) return;
    this.layerGroup.clearLayers();

    if (!this.selectedSuspect || this.selectedSuspect.movements.length === 0) return;

    const coords = this.selectedSuspect.movements
      .map(m => [m.latitude, m.longitude]) as L.LatLngExpression[];

    // Add glowing polyline
    const polyline = L.polyline(coords, { 
      color: '#06b6d4',
      weight: 3,
      opacity: 0.8,
      dashArray: '5, 10',
      lineCap: 'round'
    });
    
    this.layerGroup.addLayer(polyline);

    // Add glowing markers
    this.selectedSuspect.movements.forEach((movement, index) => {
      const isLast = index === this.selectedSuspect!.movements.length - 1;
      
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