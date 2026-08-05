export interface Sighting {
  id: string;
  city: string;
  lat: number;
  lng: number;
  note: string;
  reporter: string;
  timestamp: string; // ISO string
}
