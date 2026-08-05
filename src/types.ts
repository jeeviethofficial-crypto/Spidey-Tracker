export interface Sighting {
  id: string;
  city: string;
  lat: number;
  lng: number;
  note: string;
  reporter: string;
  timestamp: string; // ISO string
  isAdminPin?: boolean;
  userUid?: string;
}

export interface VisitorLog {
  id: string;
  name: string;
  device: string;
  ipAddress: string;
  timestamp: string;
}
