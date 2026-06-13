import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StationService, Station } from '../../services/station.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-stations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stations.component.html'
})
export class StationsComponent implements OnInit {
  private stationsApi = inject(StationService);
  private bookingApi  = inject(BookingService);

  stations = signal<Station[]>([]);
  loading = signal(true);
  city = '';

  selected = signal<Station | null>(null);
  startTime = ''; endTime = '';
  booking = signal(false);
  bookingError = signal<string | null>(null);

  ngOnInit() { this.search(); }

  search() {
    this.loading.set(true);
    this.stationsApi.list(this.city || undefined).subscribe({
      next: r => { this.stations.set(r.content ?? []); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  openBooking(s: Station) { this.selected.set(s); this.bookingError.set(null); }
  closeBooking() { this.selected.set(null); }

  confirm() {
    if (!this.selected() || !this.startTime || !this.endTime) {
      this.bookingError.set('Please pick a start and end time.'); return;
    }
    this.booking.set(true); this.bookingError.set(null);
    this.bookingApi.create(this.selected()!.id, this.startTime, this.endTime).subscribe({
      next: () => { this.booking.set(false); this.closeBooking(); alert('Booking placed — check My Bookings.'); },
      error: e => { this.bookingError.set(e.error?.message ?? 'Could not book'); this.booking.set(false); }
    });
  }
}
