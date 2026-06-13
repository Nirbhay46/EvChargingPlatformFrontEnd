import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Station {
  id: number; name: string; city: string; address: string;
  latitude: number; longitude: number;
  totalSlots: number; powerKw: number;
  connectorType: string;
  pricePerKwh: number; currency: string;
  status: 'ACTIVE' | 'MAINTENANCE' | 'OFFLINE';
}

@Injectable({ providedIn: 'root' })
export class StationService {
  constructor(private http: HttpClient) {}
  list(city?: string)        { return this.http.get<{ content: Station[] }>(`${environment.apiUrl}/stations`, { params: city ? { city } : {} }); }
  get(id: number)            { return this.http.get<Station>(`${environment.apiUrl}/stations/${id}`); }
}
