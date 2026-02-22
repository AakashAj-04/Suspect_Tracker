export interface Movement {
  timestamp: string;
  latitude: number;
  longitude: number;
  locationName: string;
  durationMinutes: number;
  activityTag?: string;
}