import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Booking {
  id: number; userId: number; userEmail: string;
  stationId: number; stationName: string;
  startTime: string; endTime: string;
  estimatedCost: number; currency: string;
  status: string; createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  constructor(private http: HttpClient) {}
  create(stationId: number, startTime: string, endTime: string) {
    const idempotencyKey = `${stationId}-${startTime}-${Date.now()}`;
    return this.http.post<Booking>(`${environment.apiUrl}/bookings`,
      { stationId, startTime, endTime, idempotencyKey });
  }
  myBookings() { return this.http.get<{ content: Booking[] }>(`${environment.apiUrl}/bookings?sort=startTime,desc`); }
  cancel(id: number) { return this.http.post<Booking>(`${environment.apiUrl}/bookings/${id}/cancel`, {}); }
}
