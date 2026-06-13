import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  email = ''; password = ''; fullName = '';
  loading = signal(false);
  error = signal<string | null>(null);

  submit() {
    this.loading.set(true); this.error.set(null);
    this.auth.register(this.email, this.password, this.fullName).subscribe({
      next: () => this.router.navigate(['/stations']),
      error: e => { this.error.set(e.error?.message ?? 'Registration failed'); this.loading.set(false); },
      complete: () => this.loading.set(false)
    });
  }
}
