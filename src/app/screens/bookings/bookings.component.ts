import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { BookingService, Booking } from '../../services/booking.service';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './bookings.component.html'
})
export class BookingsComponent implements OnInit {
  private api = inject(BookingService);
  bookings = signal<Booking[]>([]);
  loading = signal(true);

  ngOnInit() { this.refresh(); }

  refresh() {
    this.loading.set(true);
    this.api.myBookings().subscribe({
      next: r => { this.bookings.set(r.content ?? []); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  cancel(b: Booking) {
    if (!confirm('Cancel this booking?')) return;
    this.api.cancel(b.id).subscribe({ next: () => this.refresh() });
  }
}
